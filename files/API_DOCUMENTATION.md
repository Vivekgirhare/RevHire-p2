# RevHire API Documentation

Complete REST API documentation for RevHire Job Portal.

## Base URL
```
http://localhost:8080/api
```

## Authentication

All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 1. Authentication Endpoints

### 1.1 Register Job Seeker
Register a new job seeker account.

**Endpoint**: `POST /auth/register/jobseeker`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "1234567890",
  "location": "New York",
  "currentEmploymentStatus": "Employed"
}
```

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Job seeker registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "JOB_SEEKER",
    "userId": 1
  }
}
```

### 1.2 Register Employer
Register a new employer account.

**Endpoint**: `POST /auth/register/employer`

**Request Body**:
```json
{
  "name": "Jane Smith",
  "email": "jane@techcorp.com",
  "password": "password123",
  "phone": "9876543210",
  "companyName": "Tech Corp",
  "industry": "Technology",
  "description": "Leading tech company",
  "website": "https://techcorp.com",
  "location": "San Francisco",
  "companySize": 500
}
```

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Employer registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "email": "jane@techcorp.com",
    "name": "Jane Smith",
    "role": "EMPLOYER",
    "userId": 2
  }
}
```

### 1.3 Login
Authenticate and receive JWT token.

**Endpoint**: `POST /auth/login`

**Request Body**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "email": "john@example.com",
    "name": "John Doe",
    "role": "JOB_SEEKER",
    "userId": 1
  }
}
```

---

## 2. Job Endpoints

### 2.1 Create Job
Create a new job posting (Employer only).

**Endpoint**: `POST /jobs`  
**Auth**: Required (Employer)

**Request Body**:
```json
{
  "title": "Software Engineer",
  "description": "We are looking for a talented software engineer...",
  "requiredSkills": "Java, Spring Boot, MySQL, REST APIs",
  "location": "San Francisco, CA",
  "salaryRange": "$80,000 - $120,000",
  "jobType": "FULL_TIME",
  "experienceYears": 3,
  "educationRequirement": "Bachelor's in Computer Science",
  "applicationDeadline": "2024-12-31",
  "numberOfOpenings": 2
}
```

**Job Types**: `FULL_TIME`, `PART_TIME`, `CONTRACT`, `INTERNSHIP`, `REMOTE`

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "id": 1,
    "title": "Software Engineer",
    "description": "We are looking for...",
    "requiredSkills": "Java, Spring Boot, MySQL",
    "location": "San Francisco, CA",
    "salaryRange": "$80,000 - $120,000",
    "jobType": "FULL_TIME",
    "experienceYears": 3,
    "educationRequirement": "Bachelor's in Computer Science",
    "applicationDeadline": "2024-12-31",
    "numberOfOpenings": 2,
    "active": true,
    "filled": false,
    "postedDate": "2024-01-15",
    "companyName": "Tech Corp",
    "employerId": 1,
    "applicationCount": 0
  }
}
```

### 2.2 Update Job
Update an existing job (Employer only, own jobs).

**Endpoint**: `PUT /jobs/{jobId}`  
**Auth**: Required (Employer)

**Request Body**: Same as Create Job

### 2.3 Search Jobs
Search jobs with filters (Public).

**Endpoint**: `GET /jobs/search`

**Query Parameters**:
- `title` (optional): Job title keyword
- `location` (optional): Location keyword
- `experienceYears` (optional): Maximum experience required
- `jobType` (optional): Job type enum
- `postedAfter` (optional): Date in format YYYY-MM-DD

**Example**:
```
GET /jobs/search?title=engineer&location=francisco&experienceYears=5&jobType=FULL_TIME
```

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Jobs retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "Software Engineer",
      "companyName": "Tech Corp",
      "location": "San Francisco",
      "salaryRange": "$80k-$120k",
      "jobType": "FULL_TIME",
      "experienceYears": 3,
      "postedDate": "2024-01-15",
      "applicationCount": 5
    }
  ]
}
```

### 2.4 Get All Active Jobs
Get all active job postings (Public).

**Endpoint**: `GET /jobs/active`

**Response**: `200 OK` (Same format as search)

### 2.5 Get Job By ID
Get detailed job information (Public).

**Endpoint**: `GET /jobs/{jobId}`

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Job retrieved successfully",
  "data": {
    "id": 1,
    "title": "Software Engineer",
    "description": "Full job description...",
    "requiredSkills": "Java, Spring Boot",
    "location": "San Francisco",
    "salaryRange": "$80k-$120k",
    "jobType": "FULL_TIME",
    "experienceYears": 3,
    "educationRequirement": "Bachelor's",
    "applicationDeadline": "2024-12-31",
    "numberOfOpenings": 2,
    "active": true,
    "filled": false,
    "postedDate": "2024-01-15",
    "companyName": "Tech Corp",
    "employerId": 1,
    "applicationCount": 5
  }
}
```

### 2.6 Get My Jobs
Get all jobs posted by the employer (Employer only).

**Endpoint**: `GET /jobs/my-jobs`  
**Auth**: Required (Employer)

### 2.7 Toggle Job Status
Activate or deactivate a job (Employer only).

**Endpoint**: `PATCH /jobs/{jobId}/toggle-status`  
**Auth**: Required (Employer)

### 2.8 Mark Job as Filled
Mark a job as filled (Employer only).

**Endpoint**: `PATCH /jobs/{jobId}/mark-filled`  
**Auth**: Required (Employer)

### 2.9 Delete Job
Delete a job posting (Employer only).

**Endpoint**: `DELETE /jobs/{jobId}`  
**Auth**: Required (Employer)

---

## 3. Application Endpoints

### 3.1 Apply for Job
Submit a job application (Job Seeker only).

**Endpoint**: `POST /applications`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "jobId": 1,
  "coverLetter": "I am very interested in this position because..."
}
```

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "id": 1,
    "jobId": 1,
    "jobTitle": "Software Engineer",
    "companyName": "Tech Corp",
    "status": "APPLIED",
    "appliedAt": "2024-01-15T10:30:00",
    "coverLetter": "I am very interested...",
    "applicantName": "John Doe",
    "applicantEmail": "john@example.com"
  }
}
```

### 3.2 Get My Applications
Get all applications submitted by the job seeker.

**Endpoint**: `GET /applications/my-applications`  
**Auth**: Required (Job Seeker)

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Applications retrieved successfully",
  "data": [
    {
      "id": 1,
      "jobId": 1,
      "jobTitle": "Software Engineer",
      "companyName": "Tech Corp",
      "status": "APPLIED",
      "appliedAt": "2024-01-15T10:30:00",
      "coverLetter": "I am very interested..."
    }
  ]
}
```

### 3.3 Get Job Applications
Get all applications for a specific job (Employer only).

**Endpoint**: `GET /applications/job/{jobId}`  
**Auth**: Required (Employer)

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Job applications retrieved successfully",
  "data": [
    {
      "id": 1,
      "jobId": 1,
      "jobTitle": "Software Engineer",
      "status": "APPLIED",
      "appliedAt": "2024-01-15T10:30:00",
      "applicantName": "John Doe",
      "applicantEmail": "john@example.com",
      "coverLetter": "I am very interested..."
    }
  ]
}
```

### 3.4 Update Application Status
Update the status of an application (Employer only).

**Endpoint**: `PATCH /applications/{applicationId}/status`  
**Auth**: Required (Employer)

**Query Parameters**:
- `status` (required): New status
- `comments` (optional): Employer comments

**Status Values**: `APPLIED`, `UNDER_REVIEW`, `SHORTLISTED`, `REJECTED`, `WITHDRAWN`

**Example**:
```
PATCH /applications/1/status?status=SHORTLISTED&comments=Great candidate
```

### 3.5 Withdraw Application
Withdraw a job application (Job Seeker only).

**Endpoint**: `PATCH /applications/{applicationId}/withdraw`  
**Auth**: Required (Job Seeker)

**Query Parameters**:
- `reason` (optional): Withdrawal reason

---

## 4. Job Seeker Endpoints

### 4.1 Create/Update Resume
Create or update textual resume.

**Endpoint**: `POST /jobseeker/resume`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "objective": "Seeking a challenging position in software development..."
}
```

### 4.2 Upload Resume File
Upload resume document (PDF/DOCX, max 2MB).

**Endpoint**: `POST /jobseeker/resume/upload`  
**Auth**: Required (Job Seeker)  
**Content-Type**: `multipart/form-data`

**Form Data**:
- `file`: Resume file (PDF or DOCX)

### 4.3 Get Resume
Get user's resume.

**Endpoint**: `GET /jobseeker/resume`  
**Auth**: Required (Job Seeker)

### 4.4 Add Education
Add education record.

**Endpoint**: `POST /jobseeker/education`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "institution": "MIT",
  "degree": "Bachelor of Science",
  "fieldOfStudy": "Computer Science",
  "startDate": "2015-09-01",
  "endDate": "2019-05-31",
  "gpa": 3.8,
  "description": "Relevant coursework..."
}
```

### 4.5 Get Education
Get all education records.

**Endpoint**: `GET /jobseeker/education`  
**Auth**: Required (Job Seeker)

### 4.6 Delete Education
Delete an education record.

**Endpoint**: `DELETE /jobseeker/education/{id}`  
**Auth**: Required (Job Seeker)

### 4.7 Add Experience
Add work experience.

**Endpoint**: `POST /jobseeker/experience`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "company": "Google",
  "position": "Software Engineer",
  "location": "Mountain View, CA",
  "startDate": "2019-06-01",
  "endDate": "2023-12-31",
  "currentlyWorking": false,
  "description": "Developed cloud infrastructure..."
}
```

### 4.8 Get Experience
Get all work experience records.

**Endpoint**: `GET /jobseeker/experience`  
**Auth**: Required (Job Seeker)

### 4.9 Delete Experience
Delete a work experience record.

**Endpoint**: `DELETE /jobseeker/experience/{id}`  
**Auth**: Required (Job Seeker)

### 4.10 Add Skill
Add a skill.

**Endpoint**: `POST /jobseeker/skills`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "skillName": "Java",
  "proficiencyLevel": "ADVANCED"
}
```

**Proficiency Levels**: `BEGINNER`, `INTERMEDIATE`, `ADVANCED`, `EXPERT`

### 4.11 Get Skills
Get all skills.

**Endpoint**: `GET /jobseeker/skills`  
**Auth**: Required (Job Seeker)

### 4.12 Delete Skill
Delete a skill.

**Endpoint**: `DELETE /jobseeker/skills/{id}`  
**Auth**: Required (Job Seeker)

### 4.13 Add Certification
Add a certification.

**Endpoint**: `POST /jobseeker/certifications`  
**Auth**: Required (Job Seeker)

**Request Body**:
```json
{
  "certificationName": "AWS Certified Solutions Architect",
  "issuingOrganization": "Amazon Web Services",
  "issueDate": "2023-01-15",
  "expiryDate": "2026-01-15",
  "credentialId": "ABC123XYZ",
  "credentialUrl": "https://aws.amazon.com/verify/ABC123"
}
```

### 4.14 Get Certifications
Get all certifications.

**Endpoint**: `GET /jobseeker/certifications`  
**Auth**: Required (Job Seeker)

### 4.15 Delete Certification
Delete a certification.

**Endpoint**: `DELETE /jobseeker/certifications/{id}`  
**Auth**: Required (Job Seeker)

### 4.16 Save Job
Save a job to favorites.

**Endpoint**: `POST /jobseeker/saved-jobs/{jobId}`  
**Auth**: Required (Job Seeker)

### 4.17 Unsave Job
Remove a job from favorites.

**Endpoint**: `DELETE /jobseeker/saved-jobs/{jobId}`  
**Auth**: Required (Job Seeker)

### 4.18 Get Saved Jobs
Get all saved jobs.

**Endpoint**: `GET /jobseeker/saved-jobs`  
**Auth**: Required (Job Seeker)

---

## 5. Employer Endpoints

### 5.1 Get Profile
Get employer profile.

**Endpoint**: `GET /employer/profile`  
**Auth**: Required (Employer)

### 5.2 Update Profile
Update employer profile.

**Endpoint**: `PUT /employer/profile`  
**Auth**: Required (Employer)

**Request Body**:
```json
{
  "companyName": "Tech Corp",
  "industry": "Technology",
  "description": "Updated description",
  "website": "https://techcorp.com",
  "location": "San Francisco",
  "companySize": 600
}
```

### 5.3 Get Dashboard Statistics
Get employer dashboard statistics.

**Endpoint**: `GET /employer/dashboard`  
**Auth**: Required (Employer)

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Dashboard statistics retrieved successfully",
  "data": {
    "totalJobs": 10,
    "activeJobs": 7,
    "totalApplications": 45,
    "pendingReviews": 12
  }
}
```

---

## 6. Notification Endpoints

### 6.1 Get All Notifications
Get all notifications for the user.

**Endpoint**: `GET /notifications`  
**Auth**: Required

### 6.2 Get Unread Notifications
Get only unread notifications.

**Endpoint**: `GET /notifications/unread`  
**Auth**: Required

### 6.3 Get Unread Count
Get count of unread notifications.

**Endpoint**: `GET /notifications/unread/count`  
**Auth**: Required

**Response**: `200 OK`
```json
{
  "success": true,
  "message": "Unread count retrieved successfully",
  "data": 5
}
```

### 6.4 Mark as Read
Mark a notification as read.

**Endpoint**: `PATCH /notifications/{notificationId}/read`  
**Auth**: Required

### 6.5 Mark All as Read
Mark all notifications as read.

**Endpoint**: `PATCH /notifications/mark-all-read`  
**Auth**: Required

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "email": "Invalid email format",
    "password": "Password must be at least 6 characters"
  }
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid credentials",
  "data": null
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Job not found",
  "data": null
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "An error occurred: ...",
  "data": null
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider:
- 100 requests per minute per IP
- 1000 requests per hour per user

## Pagination

For endpoints returning lists, pagination can be added:
```
GET /jobs/search?page=0&size=20&sort=postedDate,desc
```

## Versioning

Current API version: v1  
Future versions will use URL versioning: `/api/v2/...`
