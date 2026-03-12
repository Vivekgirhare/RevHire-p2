# Postman API Testing Guide - RevHire

Complete guide for testing RevHire APIs using Postman.

## Setup

### 1. Install Postman
Download from: https://www.postman.com/downloads/

### 2. Create Environment

1. Click "Environments" in Postman
2. Click "+" to create new environment
3. Name it "RevHire Local"
4. Add variables:

| Variable | Initial Value | Current Value |
|----------|--------------|---------------|
| baseUrl | http://localhost:8080/api | http://localhost:8080/api |
| token | | (will be set automatically) |
| jobSeekerId | | (will be set automatically) |
| employerId | | (will be set automatically) |
| jobId | | (will be set automatically) |
| applicationId | | (will be set automatically) |

### 3. Import Collection

Create a new collection named "RevHire API" and add the requests below.

---

## Collection Structure

```
RevHire API/
├── 1. Authentication/
│   ├── Register Job Seeker
│   ├── Register Employer
│   └── Login
├── 2. Jobs/
│   ├── Create Job
│   ├── Get All Active Jobs
│   ├── Search Jobs
│   ├── Get Job By ID
│   ├── Update Job
│   ├── Toggle Job Status
│   ├── Mark Job as Filled
│   └── Delete Job
├── 3. Applications/
│   ├── Apply for Job
│   ├── Get My Applications
│   ├── Get Job Applications
│   ├── Get Application Details
│   ├── Update Application Status
│   └── Withdraw Application
├── 4. Resume/
│   ├── Create/Update Resume
│   ├── Upload Resume File
│   ├── Get Resume
│   ├── Add Education
│   ├── Get Education
│   ├── Delete Education
│   ├── Add Experience
│   ├── Get Experience
│   ├── Delete Experience
│   ├── Add Skill
│   ├── Get Skills
│   ├── Delete Skill
│   ├── Add Certification
│   ├── Get Certifications
│   └── Delete Certification
├── 5. Saved Jobs/
│   ├── Save Job
│   ├── Unsave Job
│   └── Get Saved Jobs
└── 6. Notifications/
    ├── Get All Notifications
    ├── Get Unread Notifications
    ├── Get Unread Count
    ├── Mark as Read
    ├── Delete Notification
    └── Mark All as Read
```

---

## Detailed Requests

### 1. Authentication

#### 1.1 Register Job Seeker
```
POST {{baseUrl}}/auth/register/jobseeker
```

**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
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

**Tests (Scripts tab):**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
    pm.environment.set("jobSeekerId", jsonData.data.userId);
}
```

#### 1.2 Register Employer
```
POST {{baseUrl}}/auth/register/employer
```

**Body:**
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
  "companySize": "500"
}
```

**Tests:**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
    pm.environment.set("employerId", jsonData.data.userId);
}
```

#### 1.3 Login
```
POST {{baseUrl}}/auth/login
```

**Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Tests:**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("token", jsonData.data.token);
}
```

---

### 2. Jobs

**Note:** Add this to Authorization tab for all protected endpoints:
- Type: Bearer Token
- Token: `{{token}}`

#### 2.1 Create Job (Employer)
```
POST {{baseUrl}}/jobs
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "title": "Senior Software Engineer",
  "description": "We are looking for an experienced software engineer to join our team...",
  "requiredSkills": "Java, Spring Boot, MySQL, REST APIs, Microservices",
  "location": "San Francisco, CA",
  "salaryRange": "$120,000 - $160,000",
  "jobType": "FULL_TIME",
  "experienceYears": 5,
  "educationRequirement": "Bachelor's in Computer Science or related field",
  "applicationDeadline": "2024-12-31",
  "numberOfOpenings": 2
}
```

**Tests:**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("jobId", jsonData.data.id);
}
```

#### 2.2 Get All Active Jobs
```
GET {{baseUrl}}/jobs/active
```

#### 2.3 Search Jobs
```
GET {{baseUrl}}/jobs/search?title=engineer&location=francisco&experienceYears=5&jobType=FULL_TIME
```

#### 2.4 Get Job By ID
```
GET {{baseUrl}}/jobs/{{jobId}}
```

#### 2.5 Update Job (Employer)
```
PUT {{baseUrl}}/jobs/{{jobId}}
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:** (Same as Create Job)

#### 2.6 Toggle Job Status (Employer)
```
PATCH {{baseUrl}}/jobs/{{jobId}}/toggle-status
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 2.7 Mark Job as Filled (Employer)
```
PATCH {{baseUrl}}/jobs/{{jobId}}/mark-filled
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 2.8 Delete Job (Employer)
```
DELETE {{baseUrl}}/jobs/{{jobId}}
```

**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 3. Applications

#### 3.1 Apply for Job (Job Seeker)
```
POST {{baseUrl}}/applications
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "jobId": {{jobId}},
  "coverLetter": "I am very interested in this position because I have 5 years of experience in software development..."
}
```

**Tests:**
```javascript
if (pm.response.code === 200) {
    var jsonData = pm.response.json();
    pm.environment.set("applicationId", jsonData.data.id);
}
```

#### 3.2 Get My Applications (Job Seeker)
```
GET {{baseUrl}}/applications/my-applications
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 3.3 Get Job Applications (Employer)
```
GET {{baseUrl}}/applications/job/{{jobId}}
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 3.4 Get Application Details (Employer)
```
GET {{baseUrl}}/applications/{{applicationId}}/details
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 3.5 Update Application Status (Employer)
```
PATCH {{baseUrl}}/applications/{{applicationId}}/status?status=SHORTLISTED&comments=Great candidate with excellent skills
```

**Headers:**
```
Authorization: Bearer {{token}}
```

**Status values:** APPLIED, UNDER_REVIEW, SHORTLISTED, REJECTED, WITHDRAWN

#### 3.6 Withdraw Application (Job Seeker)
```
PATCH {{baseUrl}}/applications/{{applicationId}}/withdraw?reason=Found another opportunity
```

**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 4. Resume

#### 4.1 Create/Update Resume (Job Seeker)
```
POST {{baseUrl}}/jobseeker/resume
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "objective": "Seeking a challenging position in software development where I can utilize my skills in Java and Spring Boot to contribute to innovative projects."
}
```

#### 4.2 Upload Resume File (Job Seeker)
```
POST {{baseUrl}}/jobseeker/resume/upload
```

**Headers:**
```
Authorization: Bearer {{token}}
```

**Body (form-data):**
- Key: `file`
- Type: File
- Value: Select your PDF or DOCX file

#### 4.3 Get Resume (Job Seeker)
```
GET {{baseUrl}}/jobseeker/resume
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.4 Add Education (Job Seeker)
```
POST {{baseUrl}}/jobseeker/education
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "institution": "Massachusetts Institute of Technology",
  "degree": "Bachelor of Science",
  "fieldOfStudy": "Computer Science",
  "startDate": "2015-09-01",
  "endDate": "2019-05-31",
  "gpa": 3.8,
  "description": "Relevant coursework: Data Structures, Algorithms, Database Systems, Software Engineering"
}
```

#### 4.5 Get Education (Job Seeker)
```
GET {{baseUrl}}/jobseeker/education
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.6 Delete Education (Job Seeker)
```
DELETE {{baseUrl}}/jobseeker/education/1
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.7 Add Experience (Job Seeker)
```
POST {{baseUrl}}/jobseeker/experience
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "company": "Google Inc.",
  "position": "Software Engineer",
  "location": "Mountain View, CA",
  "startDate": "2019-06-01",
  "endDate": "2023-12-31",
  "currentlyWorking": false,
  "description": "Developed and maintained cloud infrastructure services using Java and Spring Boot. Led a team of 5 engineers in implementing microservices architecture."
}
```

#### 4.8 Get Experience (Job Seeker)
```
GET {{baseUrl}}/jobseeker/experience
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.9 Delete Experience (Job Seeker)
```
DELETE {{baseUrl}}/jobseeker/experience/1
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.10 Add Skill (Job Seeker)
```
POST {{baseUrl}}/jobseeker/skills
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "skillName": "Java",
  "proficiencyLevel": "ADVANCED"
}
```

**Proficiency Levels:** BEGINNER, INTERMEDIATE, ADVANCED, EXPERT

#### 4.11 Get Skills (Job Seeker)
```
GET {{baseUrl}}/jobseeker/skills
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.12 Delete Skill (Job Seeker)
```
DELETE {{baseUrl}}/jobseeker/skills/1
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.13 Add Certification (Job Seeker)
```
POST {{baseUrl}}/jobseeker/certifications
```

**Headers:**
```
Authorization: Bearer {{token}}
Content-Type: application/json
```

**Body:**
```json
{
  "certificationName": "AWS Certified Solutions Architect - Professional",
  "issuingOrganization": "Amazon Web Services",
  "issueDate": "2023-01-15",
  "expiryDate": "2026-01-15",
  "credentialId": "AWS-PSA-12345",
  "credentialUrl": "https://aws.amazon.com/verification/AWS-PSA-12345"
}
```

#### 4.14 Get Certifications (Job Seeker)
```
GET {{baseUrl}}/jobseeker/certifications
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 4.15 Delete Certification (Job Seeker)
```
DELETE {{baseUrl}}/jobseeker/certifications/1
```

**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 5. Saved Jobs

#### 5.1 Save Job (Job Seeker)
```
POST {{baseUrl}}/jobseeker/saved-jobs/{{jobId}}
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 5.2 Unsave Job (Job Seeker)
```
DELETE {{baseUrl}}/jobseeker/saved-jobs/{{jobId}}
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 5.3 Get Saved Jobs (Job Seeker)
```
GET {{baseUrl}}/jobseeker/saved-jobs
```

**Headers:**
```
Authorization: Bearer {{token}}
```

---

### 6. Notifications

#### 6.1 Get All Notifications
```
GET {{baseUrl}}/notifications
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 6.2 Get Unread Notifications
```
GET {{baseUrl}}/notifications/unread
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 6.3 Get Unread Count
```
GET {{baseUrl}}/notifications/unread/count
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 6.4 Mark as Read
```
PATCH {{baseUrl}}/notifications/1/read
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 6.5 Delete Notification
```
DELETE {{baseUrl}}/notifications/1
```

**Headers:**
```
Authorization: Bearer {{token}}
```

#### 6.6 Mark All as Read
```
PATCH {{baseUrl}}/notifications/mark-all-read
```

**Headers:**
```
Authorization: Bearer {{token}}
```

---

## Testing Workflow

### Complete Test Flow

1. **Register Job Seeker**
   - Register → Save token
   
2. **Create Resume**
   - Create resume objective
   - Add education
   - Add experience
   - Add skills
   - Add certifications
   - Upload resume file

3. **Register Employer**
   - Register → Save token
   
4. **Create Job**
   - Create job → Save jobId
   
5. **Apply for Job (as Job Seeker)**
   - Login as job seeker
   - Apply for job → Save applicationId
   
6. **Manage Application (as Employer)**
   - Login as employer
   - Get job applications
   - View application details
   - Update status to SHORTLISTED

7. **Check Notifications (as Job Seeker)**
   - Login as job seeker
   - Get unread notifications
   - Mark as read

---

## Tips

### 1. Use Collection Variables
Set variables in Tests tab to reuse values:
```javascript
pm.environment.set("variableName", value);
```

### 2. Pre-request Scripts
Add authentication automatically:
```javascript
pm.request.headers.add({
    key: 'Authorization',
    value: 'Bearer ' + pm.environment.get('token')
});
```

### 3. Test Assertions
Add tests to verify responses:
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response has success field", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
});
```

### 4. Run Collection
- Click "..." on collection
- Select "Run collection"
- Choose requests to run
- View results

---

## Troubleshooting

### 401 Unauthorized
- Check if token is set in environment
- Login again to get fresh token
- Verify Authorization header is set

### 404 Not Found
- Check if backend is running
- Verify endpoint URL
- Check if resource exists (jobId, applicationId, etc.)

### 400 Bad Request
- Check request body format
- Verify required fields are present
- Check data types match API requirements

---

## Export/Import Collection

### Export
1. Click "..." on collection
2. Select "Export"
3. Choose "Collection v2.1"
4. Save JSON file

### Import
1. Click "Import" in Postman
2. Select exported JSON file
3. Collection will be imported with all requests

---

**Happy Testing! 🚀**
