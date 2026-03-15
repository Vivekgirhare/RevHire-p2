# RevHire - Technical Flow Documentation

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Login Flow (Complete Layer-by-Layer)](#login-flow)
3. [Frontend Architecture](#frontend-architecture)
4. [Backend Architecture](#backend-architecture)
5. [Resume Creation Flow](#resume-creation-flow)
6. [Job Application Flow](#job-application-flow)
7. [Notification System Flow](#notification-system-flow)
8. [Security & Authentication](#security--authentication)

---

## Architecture Overview

### Technology Stack

**Frontend:**
- Angular 17 (Standalone Components)
- TypeScript
- RxJS for reactive programming
- HttpClient for API communication
- LocalStorage for token management

**Backend:**
- Spring Boot 3.x
- Spring Security with JWT
- JPA/Hibernate for ORM
- MySQL Database
- RESTful API architecture

### Layer Structure

```
Frontend Layers:
├── Components (UI Layer)
├── Services (Business Logic & HTTP)
├── Guards (Route Protection)
├── Interceptors (HTTP Middleware)
├── Models (TypeScript Interfaces)
└── Routing (Navigation)

Backend Layers:
├── Controller (REST Endpoints)
├── Service (Business Logic)
├── Repository (Data Access)
├── Entity (Database Models)
├── Security (JWT & Filters)
└── DTO (Data Transfer Objects)
```

---

## Login Flow (Complete Layer-by-Layer)

### Step-by-Step Login Process

#### 1. USER ACTION (Browser)
```
User enters email and password in login form
User clicks "Login" button
```

#### 2. FRONTEND - Component Layer
**File:** `frontend/src/app/components/login/login.component.ts`

```typescript
onSubmit(): void {
  this.loading = true;
  this.errorMessage = '';
  
  // Call AuthService with credentials
  this.authService.login(this.credentials).subscribe({
    next: (response) => {
      // Handle success - navigate to dashboard
      if (response.success) {
        const user = response.data;
        if (user.role === 'JOB_SEEKER') {
          this.router.navigate(['/jobseeker/dashboard']);
        } else if (user.role === 'EMPLOYER') {
          this.router.navigate(['/employer/dashboard']);
        }
      }
    },
    error: (error) => {
      // Handle error - show message
      this.errorMessage = error.error?.message || 'Login failed';
      this.loading = false;
    }
  });
}
```

**What happens:**
- Component collects form data (email, password)
- Calls `authService.login()` method
- Subscribes to Observable (RxJS pattern)
- Waits for response asynchronously
- On success: navigates to appropriate dashboard
- On error: displays error message

---

#### 3. FRONTEND - Service Layer
**File:** `frontend/src/app/services/auth.service.ts`

```typescript
login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
  return this.http.post<ApiResponse<LoginResponse>>(`${this.apiUrl}/login`, credentials)
    .pipe(
      tap(response => {
        if (response.success && response.data) {
          // Store user data in localStorage
          localStorage.setItem('currentUser', JSON.stringify(response.data));
          localStorage.setItem('token', response.data.token);
          // Update BehaviorSubject for reactive state
          this.currentUserSubject.next(response.data);
        }
      })
    );
}
```

**What happens:**
- Service receives credentials from component
- Makes HTTP POST request to `http://localhost:8080/api/auth/login`
- Returns Observable that component subscribes to
- Uses RxJS `tap` operator to perform side effects
- Stores JWT token in localStorage
- Stores user data in localStorage
- Updates `currentUserSubject` (BehaviorSubject) for reactive state management
- Other components can subscribe to `currentUser$` to get login state

---

#### 4. FRONTEND - HTTP Interceptor
**File:** `frontend/src/app/interceptors/auth.interceptor.ts`

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  
  if (token) {
    const cloned = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    });
    return next(cloned);
  }
  
  return next(req);
};
```

**What happens:**
- Interceptor runs BEFORE every HTTP request
- Checks if JWT token exists in localStorage
- If token exists: clones request and adds `Authorization: Bearer <token>` header
- If no token: passes request unchanged
- This ensures all API calls include authentication token automatically

---

#### 5. HTTP REQUEST (Network)
```
POST http://localhost:8080/api/auth/login
Headers:
  Content-Type: application/json
Body:
  {
    "email": "user@example.com",
    "password": "password123"
  }
```

**What happens:**
- HTTP request travels over network from Angular app (port 4200) to Spring Boot backend (port 8080)
- Request contains JSON payload with credentials
- CORS is handled by Spring Boot configuration

---

#### 6. BACKEND - Security Filter Chain
**File:** `src/main/java/com/revhire/revhire/config/SecurityConfig.java`

```java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http
        .csrf(AbstractHttpConfigurer::disable)
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/auth/**").permitAll()  // Login endpoint is public
            .anyRequest().authenticated()
        )
        .sessionManagement(session -> session
            .sessionCreationPolicy(SessionCreationPolicy.STATELESS)  // No sessions, JWT only
        )
        .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);
    
    return http.build();
}
```

**What happens:**
- Spring Security intercepts ALL incoming requests
- Checks URL pattern: `/api/auth/login` matches `/api/auth/**`
- This endpoint is marked as `permitAll()` - no authentication required
- Request is allowed to proceed to controller
- JWT filter is NOT executed for login endpoint (no token to validate yet)

---

#### 7. BACKEND - Controller Layer
**File:** `src/main/java/com/revhire/revhire/controller/AuthController.java`

```java
@PostMapping("/login")
public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest request) {
    LoginResponse response = authService.login(request);
    return ResponseEntity.ok(new ApiResponse<>(true, "Login successful", response));
}
```

**What happens:**
- `@RestController` annotation makes this a REST API endpoint
- `@PostMapping("/login")` maps POST requests to `/api/auth/login`
- `@RequestBody` automatically deserializes JSON to `LoginRequest` object
- `@Valid` triggers validation annotations on `LoginRequest` class
- Calls `authService.login()` method (delegates to service layer)
- Wraps response in `ApiResponse` wrapper (standardized response format)
- Returns HTTP 200 OK with JSON response

**Controller Responsibility:**
- Receive HTTP requests
- Validate input
- Delegate to service layer
- Return HTTP responses
- NO business logic here

---

#### 8. BACKEND - Service Layer
**File:** `src/main/java/com/revhire/revhire/service/AuthService.java`

```java
public LoginResponse login(LoginRequest request) {
    log.info("Login attempt for: {}", request.getEmail());
    
    // Step 1: Authenticate with Spring Security
    authenticationManager.authenticate(
        new UsernamePasswordAuthenticationToken(
            request.getEmail(),
            request.getPassword()
        )
    );

    // Step 2: Load user from database
    User user = userRepository.findByEmail(request.getEmail())
        .orElseThrow(() -> new BadRequestException("Invalid credentials"));

    // Step 3: Generate JWT token
    String token = jwtService.generateToken(user);

    log.info("User logged in successfully: {}", user.getEmail());
    
    // Step 4: Build response
    return LoginResponse.builder()
        .token(token)
        .email(user.getEmail())
        .name(user.getName())
        .role(user.getRole().name())
        .userId(user.getId())
        .build();
}
```

**What happens - Step by Step:**

**Step 1: Authentication**
- `authenticationManager.authenticate()` is Spring Security's authentication mechanism
- Creates `UsernamePasswordAuthenticationToken` with email and password
- Spring Security internally:
  - Calls `UserDetailsService.loadUserByUsername(email)`
  - Retrieves user from database
  - Uses `PasswordEncoder` (BCrypt) to compare passwords
  - If passwords don't match: throws `BadCredentialsException`
  - If match: authentication succeeds

**Step 2: Load User**
- After authentication succeeds, load full user object from database
- Uses `userRepository.findByEmail()` (JPA repository method)
- If user not found: throws exception (shouldn't happen after authentication)

**Step 3: Generate JWT Token**
- Calls `jwtService.generateToken(user)`
- Creates JWT with user's email as subject
- Signs token with secret key
- Sets expiration time (24 hours by default)

**Step 4: Build Response**
- Creates `LoginResponse` DTO with user info and token
- Returns to controller

**Service Responsibility:**
- Business logic
- Orchestrate multiple operations
- Call repositories for data access
- Handle transactions
- Throw business exceptions

---
