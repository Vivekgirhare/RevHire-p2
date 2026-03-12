# Entity Relationship Diagram - RevHire

## ER Diagram (Text Representation)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           REVHIRE DATABASE SCHEMA                            │
└─────────────────────────────────────────────────────────────────────────────┘

┌──────────────────┐
│      USERS       │
├──────────────────┤
│ PK id            │
│    name          │
│ UK email         │
│    password      │
│    phone         │
│    location      │
│    role          │◄────────────────────────────────────┐
│    current_      │                                     │
│    employment_   │                                     │
│    status        │                                     │
│    enabled       │                                     │
│    created_at    │                                     │
│    updated_at    │                                     │
└────────┬─────────┘                                     │
         │                                               │
         │ 1:1                                           │
         │                                               │
         ▼                                               │
┌──────────────────┐                                     │
│    EMPLOYERS     │                                     │
├──────────────────┤                                     │
│ PK id            │                                     │
│ FK user_id       │                                     │
│    company_name  │                                     │
│    industry      │                                     │
│    company_size  │                                     │
│    description   │                                     │
│    website       │                                     │
│    company_      │                                     │
│    location      │                                     │
│    created_at    │                                     │
│    updated_at    │                                     │
└────────┬─────────┘                                     │
         │                                               │
         │ 1:N                                           │
         │                                               │
         ▼                                               │
┌──────────────────┐                                     │
│      JOBS        │                                     │
├──────────────────┤                                     │
│ PK id            │                                     │
│ FK employer_id   │                                     │
│    title         │                                     │
│    description   │                                     │
│    required_     │                                     │
│    skills        │                                     │
│    location      │                                     │
│    salary_range  │                                     │
│    job_type      │                                     │
│    experience_   │                                     │
│    years         │                                     │
│    education_    │                                     │
│    requirement   │                                     │
│    application_  │                                     │
│    deadline      │                                     │
│    number_of_    │                                     │
│    openings      │                                     │
│    active        │                                     │
│    filled        │                                     │
│    posted_date   │                                     │
│    created_at    │                                     │
│    updated_at    │                                     │
└────────┬─────────┘                                     │
         │                                               │
         │ 1:N                                           │
         │                                               │
         ▼                                               │
┌──────────────────┐         ┌──────────────────┐       │
│ JOB_APPLICATIONS │         │   SAVED_JOBS     │       │
├──────────────────┤         ├──────────────────┤       │
│ PK id            │         │ PK id            │       │
│ FK applicant_id  │◄────────┤ FK user_id       │◄──────┘
│ FK job_id        │         │ FK job_id        │
│    cover_letter  │         │    saved_at      │
│    status        │         └──────────────────┘
│    employer_     │
│    comments      │
│    withdrawal_   │
│    reason        │
│    applied_at    │
│    created_at    │
│    updated_at    │
└──────────────────┘


┌──────────────────┐
│     RESUMES      │
├──────────────────┤
│ PK id            │
│ FK user_id       │◄─────────────────────────┐
│    objective     │                          │
│    uploaded_     │                          │
│    resume_url    │                          │
│    uploaded_     │                          │
│    resume_file_  │                          │
│    name          │                          │
│    created_at    │                          │
│    updated_at    │                          │
└──────────────────┘                          │
                                              │
                                              │ 1:1
                                              │
┌──────────────────┐                          │
│    EDUCATION     │                          │
├──────────────────┤                          │
│ PK id            │                          │
│ FK user_id       │◄─────────────────────────┤
│    institution   │                          │
│    degree        │                          │
│    field_of_     │                          │
│    study         │                          │
│    start_date    │                          │
│    end_date      │                          │
│    gpa           │                          │
│    description   │                          │
└──────────────────┘                          │
                                              │
                                              │ 1:N
┌──────────────────┐                          │
│   EXPERIENCE     │                          │
├──────────────────┤                          │
│ PK id            │                          │
│ FK user_id       │◄─────────────────────────┤
│    company       │                          │
│    position      │                          │
│    location      │                          │
│    start_date    │                          │
│    end_date      │                          │
│    currently_    │                          │
│    working       │                          │
│    description   │                          │
└──────────────────┘                          │
                                              │
                                              │ 1:N
┌──────────────────┐                          │
│      SKILLS      │                          │
├──────────────────┤                          │
│ PK id            │                          │
│ FK user_id       │◄─────────────────────────┤
│    skill_name    │                          │
│    proficiency_  │                          │
│    level         │                          │
└──────────────────┘                          │
                                              │
                                              │ 1:N
┌──────────────────┐                          │
│  CERTIFICATIONS  │                          │
├──────────────────┤                          │
│ PK id            │                          │
│ FK user_id       │◄─────────────────────────┤
│    certification_│                          │
│    name          │                          │
│    issuing_      │                          │
│    organization  │                          │
│    issue_date    │                          │
│    expiry_date   │                          │
│    credential_id │                          │
│    credential_url│                          │
└──────────────────┘                          │
                                              │
                                              │ 1:N
┌──────────────────┐                          │
│  NOTIFICATIONS   │                          │
├──────────────────┤                          │
│ PK id            │                          │
│ FK user_id       │◄─────────────────────────┘
│    message       │
│    type          │
│    read          │
│    related_      │
│    entity_id     │
│    created_at    │
└──────────────────┘
```

## Relationships Summary

### One-to-One (1:1)
1. **User ↔ Employer**
   - One user can be one employer
   - One employer belongs to one user

2. **User ↔ Resume**
   - One user has one resume
   - One resume belongs to one user

### One-to-Many (1:N)
1. **User → Education**
   - One user can have multiple education entries

2. **User → Experience**
   - One user can have multiple work experiences

3. **User → Skills**
   - One user can have multiple skills

4. **User → Certifications**
   - One user can have multiple certifications

5. **User → Job Applications**
   - One user can submit multiple applications

6. **User → Notifications**
   - One user can have multiple notifications

7. **User → Saved Jobs**
   - One user can save multiple jobs

8. **Employer → Jobs**
   - One employer can post multiple jobs

9. **Job → Job Applications**
   - One job can receive multiple applications

10. **Job → Saved Jobs**
    - One job can be saved by multiple users

### Many-to-Many (M:N) - Through Junction Tables
1. **Users ↔ Jobs** (through job_applications)
   - Many users can apply to many jobs
   - Junction table: `job_applications`

2. **Users ↔ Jobs** (through saved_jobs)
   - Many users can save many jobs
   - Junction table: `saved_jobs`

## Cardinality Notation

```
1:1  = One-to-One
1:N  = One-to-Many
N:M  = Many-to-Many
PK   = Primary Key
FK   = Foreign Key
UK   = Unique Key
```

## Key Constraints

### Primary Keys
- All tables have an auto-incrementing `id` as primary key

### Foreign Keys
- `employers.user_id` → `users.id`
- `jobs.employer_id` → `employers.id`
- `resumes.user_id` → `users.id`
- `education.user_id` → `users.id`
- `experience.user_id` → `users.id`
- `skills.user_id` → `users.id`
- `certifications.user_id` → `users.id`
- `job_applications.applicant_id` → `users.id`
- `job_applications.job_id` → `jobs.id`
- `notifications.user_id` → `users.id`
- `saved_jobs.user_id` → `users.id`
- `saved_jobs.job_id` → `jobs.id`

### Unique Constraints
- `users.email` - Each email must be unique
- `employers.user_id` - One user can have only one employer profile
- `resumes.user_id` - One user can have only one resume
- `job_applications(applicant_id, job_id)` - User can apply once per job
- `saved_jobs(user_id, job_id)` - User can save a job only once

## Cascade Rules

All foreign keys use `ON DELETE CASCADE`:
- When a user is deleted, all related records are deleted
- When an employer is deleted, all their jobs are deleted
- When a job is deleted, all applications and saved entries are deleted

## Indexes

### Performance Indexes
- `users.email` - For login queries
- `users.role` - For role-based queries
- `jobs.active, jobs.filled` - For job search
- `jobs.posted_date` - For sorting jobs
- `jobs.location` - For location-based search
- `job_applications.status` - For filtering applications
- `notifications.read` - For unread notifications
- `notifications.created_at` - For sorting notifications

## Entity Descriptions

### Core Entities
- **Users**: Central entity for all user accounts
- **Employers**: Extended profile for employer users
- **Jobs**: Job postings created by employers
- **Resumes**: Resume information for job seekers

### Resume Components
- **Education**: Academic qualifications
- **Experience**: Work history
- **Skills**: Technical and soft skills
- **Certifications**: Professional certifications

### Application Entities
- **Job Applications**: Applications submitted by job seekers
- **Saved Jobs**: Jobs bookmarked by job seekers
- **Notifications**: System notifications for users

## Data Flow

### Job Seeker Flow
1. User registers → `users` table
2. Creates resume → `resumes` table
3. Adds education → `education` table
4. Adds experience → `experience` table
5. Adds skills → `skills` table
6. Adds certifications → `certifications` table
7. Browses jobs → `jobs` table
8. Saves job → `saved_jobs` table
9. Applies for job → `job_applications` table
10. Receives notification → `notifications` table

### Employer Flow
1. User registers → `users` table
2. Creates company profile → `employers` table
3. Posts job → `jobs` table
4. Receives applications → `job_applications` table
5. Views applicant profile → `users`, `resumes`, `education`, etc.
6. Updates application status → `job_applications` table
7. Sends notification → `notifications` table

## Visual Representation Tools

To generate a visual ER diagram, you can use:
1. **MySQL Workbench** - Import schema and generate diagram
2. **dbdiagram.io** - Online ER diagram tool
3. **Draw.io** - Manual diagram creation
4. **PlantUML** - Text-based diagram generation

## Example PlantUML Code

```plantuml
@startuml
entity "users" {
  * id : BIGINT <<PK>>
  --
  * email : VARCHAR(255) <<UK>>
  * name : VARCHAR(255)
  * password : VARCHAR(255)
  * role : VARCHAR(20)
  phone : VARCHAR(10)
  location : VARCHAR(255)
}

entity "employers" {
  * id : BIGINT <<PK>>
  --
  * user_id : BIGINT <<FK>>
  * company_name : VARCHAR(255)
  industry : VARCHAR(255)
}

entity "jobs" {
  * id : BIGINT <<PK>>
  --
  * employer_id : BIGINT <<FK>>
  * title : VARCHAR(255)
  * description : TEXT
  * location : VARCHAR(255)
}

entity "resumes" {
  * id : BIGINT <<PK>>
  --
  * user_id : BIGINT <<FK>>
  objective : VARCHAR(1000)
}

entity "job_applications" {
  * id : BIGINT <<PK>>
  --
  * applicant_id : BIGINT <<FK>>
  * job_id : BIGINT <<FK>>
  * status : VARCHAR(20)
}

users ||--|| employers : "1:1"
users ||--|| resumes : "1:1"
employers ||--o{ jobs : "1:N"
users ||--o{ job_applications : "1:N"
jobs ||--o{ job_applications : "1:N"
@enduml
```

---

For a complete visual diagram, import the database schema into MySQL Workbench or use the PlantUML code above with a PlantUML renderer.
