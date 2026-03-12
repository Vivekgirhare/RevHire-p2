# Database Schema - RevHire

Complete database schema for the RevHire job portal application.

## Database: `revhire`

## Tables Overview

1. [users](#users) - User accounts
2. [employers](#employers) - Employer profiles
3. [jobs](#jobs) - Job postings
4. [resumes](#resumes) - Resume information
5. [education](#education) - Education entries
6. [experience](#experience) - Work experience
7. [skills](#skills) - Skills
8. [certifications](#certifications) - Certifications
9. [job_applications](#job_applications) - Job applications
10. [notifications](#notifications) - User notifications
11. [saved_jobs](#saved_jobs) - Saved jobs

---

## Tables

### users
Stores user account information for both job seekers and employers.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique user ID |
| name | VARCHAR(255) | NOT NULL | User's full name |
| email | VARCHAR(255) | NOT NULL, UNIQUE | User's email (login) |
| password | VARCHAR(255) | NOT NULL | Encrypted password |
| phone | VARCHAR(10) | | Phone number |
| location | VARCHAR(255) | | User's location |
| role | VARCHAR(20) | NOT NULL | JOB_SEEKER or EMPLOYER |
| current_employment_status | VARCHAR(255) | | Current job status |
| enabled | BOOLEAN | DEFAULT TRUE | Account active status |
| created_at | TIMESTAMP | | Account creation date |
| updated_at | TIMESTAMP | | Last update date |

**Indexes:**
- PRIMARY KEY (id)
- UNIQUE INDEX (email)
- INDEX (role)

---

### employers
Stores employer/company profile information.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique employer ID |
| user_id | BIGINT | NOT NULL, UNIQUE, FOREIGN KEY | Reference to users table |
| company_name | VARCHAR(255) | NOT NULL | Company name |
| industry | VARCHAR(255) | | Industry type |
| company_size | VARCHAR(50) | | Company size |
| description | TEXT | | Company description |
| website | VARCHAR(255) | | Company website |
| company_location | VARCHAR(255) | | Company location |
| created_at | TIMESTAMP | | Profile creation date |
| updated_at | TIMESTAMP | | Last update date |

**Relationships:**
- `user_id` → `users.id` (ONE-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- UNIQUE INDEX (user_id)
- INDEX (company_name)

---

### jobs
Stores job postings created by employers.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique job ID |
| employer_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to employers table |
| title | VARCHAR(255) | NOT NULL | Job title |
| description | TEXT | NOT NULL | Job description |
| required_skills | TEXT | | Required skills |
| location | VARCHAR(255) | NOT NULL | Job location |
| salary_range | VARCHAR(100) | | Salary range |
| job_type | VARCHAR(20) | NOT NULL | FULL_TIME, PART_TIME, etc. |
| experience_years | INT | | Required experience |
| education_requirement | VARCHAR(255) | | Education requirement |
| application_deadline | DATE | | Application deadline |
| number_of_openings | INT | DEFAULT 1 | Number of positions |
| active | BOOLEAN | DEFAULT TRUE | Job is active |
| filled | BOOLEAN | DEFAULT FALSE | Position filled |
| posted_date | TIMESTAMP | | Job posting date |
| created_at | TIMESTAMP | | Creation date |
| updated_at | TIMESTAMP | | Last update date |

**Relationships:**
- `employer_id` → `employers.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (employer_id)
- INDEX (active, filled)
- INDEX (posted_date)
- INDEX (location)

---

### resumes
Stores resume information (one per user).

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique resume ID |
| user_id | BIGINT | NOT NULL, UNIQUE, FOREIGN KEY | Reference to users table |
| objective | VARCHAR(1000) | | Career objective |
| uploaded_resume_url | VARCHAR(255) | | Uploaded file path |
| uploaded_resume_file_name | VARCHAR(255) | | Original file name |
| created_at | TIMESTAMP | | Creation date |
| updated_at | TIMESTAMP | | Last update date |

**Relationships:**
- `user_id` → `users.id` (ONE-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- UNIQUE INDEX (user_id)

---

### education
Stores education entries for resumes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique education ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| institution | VARCHAR(255) | | Institution name |
| degree | VARCHAR(255) | | Degree name |
| field_of_study | VARCHAR(255) | | Field of study |
| start_date | DATE | | Start date |
| end_date | DATE | | End date |
| gpa | DOUBLE | | GPA score |
| description | VARCHAR(500) | | Additional details |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)

---

### experience
Stores work experience entries for resumes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique experience ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| company | VARCHAR(255) | | Company name |
| position | VARCHAR(255) | | Job position |
| location | VARCHAR(255) | | Job location |
| start_date | DATE | | Start date |
| end_date | DATE | | End date |
| currently_working | BOOLEAN | DEFAULT FALSE | Still working here |
| description | VARCHAR(1000) | | Job description |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)

---

### skills
Stores skills for resumes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique skill ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| skill_name | VARCHAR(255) | | Skill name |
| proficiency_level | VARCHAR(20) | | BEGINNER, INTERMEDIATE, ADVANCED, EXPERT |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)

---

### certifications
Stores certifications for resumes.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique certification ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| certification_name | VARCHAR(255) | | Certification name |
| issuing_organization | VARCHAR(255) | | Issuing organization |
| issue_date | DATE | | Issue date |
| expiry_date | DATE | | Expiry date |
| credential_id | VARCHAR(255) | | Credential ID |
| credential_url | VARCHAR(255) | | Credential URL |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)

---

### job_applications
Stores job applications submitted by job seekers.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique application ID |
| applicant_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| job_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to jobs table |
| cover_letter | TEXT | | Cover letter |
| status | VARCHAR(20) | NOT NULL | APPLIED, UNDER_REVIEW, SHORTLISTED, REJECTED, WITHDRAWN |
| employer_comments | TEXT | | Employer's comments |
| withdrawal_reason | TEXT | | Withdrawal reason |
| applied_at | TIMESTAMP | | Application date |
| created_at | TIMESTAMP | | Creation date |
| updated_at | TIMESTAMP | | Last update date |

**Relationships:**
- `applicant_id` → `users.id` (MANY-TO-ONE)
- `job_id` → `jobs.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (applicant_id)
- INDEX (job_id)
- INDEX (status)
- UNIQUE INDEX (applicant_id, job_id)

---

### notifications
Stores notifications for users.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique notification ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| message | VARCHAR(255) | | Notification message |
| type | VARCHAR(50) | | APPLICATION_STATUS_UPDATE, JOB_RECOMMENDATION, NEW_APPLICATION, GENERAL |
| read | BOOLEAN | DEFAULT FALSE | Read status |
| related_entity_id | BIGINT | | Related entity ID (job/application) |
| created_at | TIMESTAMP | | Creation date |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)
- INDEX (read)
- INDEX (created_at)

---

### saved_jobs
Stores jobs saved by job seekers.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | BIGINT | PRIMARY KEY, AUTO_INCREMENT | Unique saved job ID |
| user_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to users table |
| job_id | BIGINT | NOT NULL, FOREIGN KEY | Reference to jobs table |
| saved_at | TIMESTAMP | | Save date |

**Relationships:**
- `user_id` → `users.id` (MANY-TO-ONE)
- `job_id` → `jobs.id` (MANY-TO-ONE)

**Indexes:**
- PRIMARY KEY (id)
- INDEX (user_id)
- INDEX (job_id)
- UNIQUE INDEX (user_id, job_id)

---

## Entity Relationships

### User → Employer (1:1)
- One user can have one employer profile
- One employer profile belongs to one user

### User → Resume (1:1)
- One user can have one resume
- One resume belongs to one user

### User → Education/Experience/Skills/Certifications (1:N)
- One user can have multiple education entries
- One user can have multiple experience entries
- One user can have multiple skills
- One user can have multiple certifications

### Employer → Jobs (1:N)
- One employer can post multiple jobs
- One job belongs to one employer

### User → Job Applications (1:N)
- One user can submit multiple applications
- One application belongs to one user

### Job → Job Applications (1:N)
- One job can have multiple applications
- One application is for one job

### User → Notifications (1:N)
- One user can have multiple notifications
- One notification belongs to one user

### User → Saved Jobs (1:N)
- One user can save multiple jobs
- One saved job entry belongs to one user

---

## SQL Creation Script

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS revhire;
USE revhire;

-- Users table
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(10),
    location VARCHAR(255),
    role VARCHAR(20) NOT NULL,
    current_employment_status VARCHAR(255),
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_role (role),
    INDEX idx_email (email)
);

-- Employers table
CREATE TABLE employers (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    company_name VARCHAR(255) NOT NULL,
    industry VARCHAR(255),
    company_size VARCHAR(50),
    description TEXT,
    website VARCHAR(255),
    company_location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_company_name (company_name)
);

-- Jobs table
CREATE TABLE jobs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    employer_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    required_skills TEXT,
    location VARCHAR(255) NOT NULL,
    salary_range VARCHAR(100),
    job_type VARCHAR(20) NOT NULL,
    experience_years INT,
    education_requirement VARCHAR(255),
    application_deadline DATE,
    number_of_openings INT DEFAULT 1,
    active BOOLEAN DEFAULT TRUE,
    filled BOOLEAN DEFAULT FALSE,
    posted_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employer_id) REFERENCES employers(id) ON DELETE CASCADE,
    INDEX idx_employer (employer_id),
    INDEX idx_active_filled (active, filled),
    INDEX idx_posted_date (posted_date),
    INDEX idx_location (location)
);

-- Resumes table
CREATE TABLE resumes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL UNIQUE,
    objective VARCHAR(1000),
    uploaded_resume_url VARCHAR(255),
    uploaded_resume_file_name VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Education table
CREATE TABLE education (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    institution VARCHAR(255),
    degree VARCHAR(255),
    field_of_study VARCHAR(255),
    start_date DATE,
    end_date DATE,
    gpa DOUBLE,
    description VARCHAR(500),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Experience table
CREATE TABLE experience (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    company VARCHAR(255),
    position VARCHAR(255),
    location VARCHAR(255),
    start_date DATE,
    end_date DATE,
    currently_working BOOLEAN DEFAULT FALSE,
    description VARCHAR(1000),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Skills table
CREATE TABLE skills (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    skill_name VARCHAR(255),
    proficiency_level VARCHAR(20),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Certifications table
CREATE TABLE certifications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    certification_name VARCHAR(255),
    issuing_organization VARCHAR(255),
    issue_date DATE,
    expiry_date DATE,
    credential_id VARCHAR(255),
    credential_url VARCHAR(255),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id)
);

-- Job Applications table
CREATE TABLE job_applications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    applicant_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    cover_letter TEXT,
    status VARCHAR(20) NOT NULL,
    employer_comments TEXT,
    withdrawal_reason TEXT,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (applicant_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_applicant (applicant_id),
    INDEX idx_job (job_id),
    INDEX idx_status (status),
    UNIQUE KEY unique_application (applicant_id, job_id)
);

-- Notifications table
CREATE TABLE notifications (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    message VARCHAR(255),
    type VARCHAR(50),
    `read` BOOLEAN DEFAULT FALSE,
    related_entity_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_read (read),
    INDEX idx_created (created_at)
);

-- Saved Jobs table
CREATE TABLE saved_jobs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    job_id BIGINT NOT NULL,
    saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_job (job_id),
    UNIQUE KEY unique_saved_job (user_id, job_id)
);
```

---

## Notes

- All tables use `InnoDB` engine for transaction support
- Foreign keys have `ON DELETE CASCADE` to maintain referential integrity
- Timestamps are automatically managed by MySQL
- Indexes are created on frequently queried columns
- Unique constraints prevent duplicate entries where needed
