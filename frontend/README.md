# RevHire Frontend

Angular-based frontend application for the RevHire Job Portal.

## Features

### Job Seeker Features
- User registration and login
- Browse and search jobs with filters
- View detailed job information
- Apply for jobs with cover letter
- Track application status
- Build and manage resume
- Save favorite jobs
- Dashboard with statistics

### Employer Features
- Company registration and login
- Post and manage job listings
- View job applications
- Update application status (shortlist/reject)
- Dashboard with analytics
- Edit and delete job postings

## Technology Stack

- **Framework**: Angular 17
- **Language**: TypeScript
- **Styling**: CSS3
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router
- **Forms**: Angular Forms (Template-driven)

## Prerequisites

- Node.js 18+ and npm
- Angular CLI 17+
- Backend API running on http://localhost:8080

## Installation

### 1. Install Node.js and npm

Download and install from [nodejs.org](https://nodejs.org/)

Verify installation:
```bash
node --version
npm --version
```

### 2. Install Angular CLI

```bash
npm install -g @angular/cli
```

### 3. Install Dependencies

Navigate to the frontend directory:
```bash
cd revhire/frontend
npm install
```

## Running the Application

### Development Server

Start the development server:
```bash
npm start
```

Or:
```bash
ng serve
```

The application will be available at `http://localhost:4200`

### Production Build

Build for production:
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── components/          # UI Components
│   │   │   ├── home/
│   │   │   ├── login/
│   │   │   ├── register-jobseeker/
│   │   │   ├── register-employer/
│   │   │   ├── job-list/
│   │   │   ├── job-detail/
│   │   │   ├── jobseeker-dashboard/
│   │   │   ├── employer-dashboard/
│   │   │   ├── my-applications/
│   │   │   ├── resume-builder/
│   │   │   ├── saved-jobs/
│   │   │   ├── create-job/
│   │   │   ├── edit-job/
│   │   │   ├── job-applications/
│   │   │   └── navbar/
│   │   ├── services/            # API Services
│   │   │   ├── auth.service.ts
│   │   │   ├── job.service.ts
│   │   │   ├── application.service.ts
│   │   │   ├── jobseeker.service.ts
│   │   │   └── notification.service.ts
│   │   ├── models/              # TypeScript Interfaces
│   │   │   ├── user.model.ts
│   │   │   ├── job.model.ts
│   │   │   ├── application.model.ts
│   │   │   ├── resume.model.ts
│   │   │   └── api-response.model.ts
│   │   ├── guards/              # Route Guards
│   │   │   └── auth.guard.ts
│   │   ├── interceptors/        # HTTP Interceptors
│   │   │   └── auth.interceptor.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Configuration

### API Base URL

The API base URL is configured in each service file. Default is `http://localhost:8080/api`.

To change it, update the `apiUrl` in:
- `src/app/services/auth.service.ts`
- `src/app/services/job.service.ts`
- `src/app/services/application.service.ts`
- `src/app/services/jobseeker.service.ts`
- `src/app/services/notification.service.ts`

### Environment Configuration

For production, create environment files:

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};

// src/environments/environment.prod.ts
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api'
};
```

## Testing

### Unit Tests

Run unit tests:
```bash
npm test
```

Or:
```bash
ng test
```

### End-to-End Tests

Run e2e tests:
```bash
ng e2e
```

## User Flows

### Job Seeker Flow

1. **Registration**: Navigate to `/register/jobseeker` and fill in the form
2. **Login**: Use credentials at `/login`
3. **Browse Jobs**: View all jobs at `/jobs`
4. **Search Jobs**: Use filters to find relevant positions
5. **Apply**: Click on a job, view details, and submit application with cover letter
6. **Track Applications**: View status at `/jobseeker/applications`
7. **Build Resume**: Add education, experience, skills at `/jobseeker/resume`
8. **Save Jobs**: Bookmark interesting positions for later

### Employer Flow

1. **Registration**: Navigate to `/register/employer` and fill in company details
2. **Login**: Use credentials at `/login`
3. **Post Job**: Create new job posting at `/employer/jobs/create`
4. **Manage Jobs**: View all posted jobs at `/employer/dashboard`
5. **Review Applications**: Click "View Applications" on any job
6. **Update Status**: Shortlist or reject candidates
7. **Edit Jobs**: Modify job details or deactivate postings

## API Integration

All API calls use the Angular HttpClient with:
- JWT token authentication via interceptor
- Automatic token injection in headers
- Error handling
- Type-safe responses

### Authentication

JWT tokens are stored in localStorage and automatically included in all API requests via the `authInterceptor`.

### Route Protection

Routes are protected using guards:
- `authGuard`: Requires authentication
- `jobSeekerGuard`: Requires job seeker role
- `employerGuard`: Requires employer role

## Troubleshooting

### CORS Issues

If you encounter CORS errors, ensure the backend has CORS configured for `http://localhost:4200`.

### API Connection Failed

1. Verify backend is running on `http://localhost:8080`
2. Check API base URLs in service files
3. Verify network connectivity

### Build Errors

Clear node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port Already in Use

Change the port:
```bash
ng serve --port 4300
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License
