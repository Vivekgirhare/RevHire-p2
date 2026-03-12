# RevHire - Job Portal Application

A comprehensive full-stack job portal application built with Spring Boot and Angular, connecting job seekers with employers.

## 🚀 Features

### For Job Seekers
- ✅ Register and create profile
- ✅ Create and manage resume (textual with structured sections)
- ✅ Upload formatted resume (PDF/DOCX, max 2MB)
- ✅ Search and filter jobs
- ✅ Apply for jobs with resume and optional cover letter
- ✅ Track application status
- ✅ Receive in-app notifications
- ✅ Save jobs for later
- ✅ Withdraw applications

### For Employers
- ✅ Register company and create profile
- ✅ Post and manage job listings
- ✅ View applicant profiles and resumes
- ✅ Shortlist, reject, or review applications
- ✅ Add comments for applicants
- ✅ View application statistics
- ✅ Manage company information

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.x
- **Language**: Java 17
- **Database**: MySQL 8.0
- **Security**: Spring Security with JWT
- **ORM**: Spring Data JPA (Hibernate)
- **Build Tool**: Maven

### Frontend
- **Framework**: Angular 17
- **Language**: TypeScript
- **Styling**: CSS3
- **HTTP Client**: Angular HttpClient
- **Routing**: Angular Router

## 📋 Prerequisites

- Java 17 or higher
- Node.js 18+ and npm
- MySQL 8.0+
- Maven 3.6+

## 🚀 Quick Start

### 1. Database Setup

```sql
CREATE DATABASE revhire;
```

Update `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/revhire
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Start Backend

```bash
# From project root
mvnw spring-boot:run
```

Backend runs on: http://localhost:8080

### 3. Start Frontend

```bash
# Open new terminal
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:4200

### 4. Access Application

Open browser: http://localhost:4200

## 📱 Responsive Design

The application is fully responsive and works on:
- 📱 Mobile phones (all sizes)
- 📱 Tablets (all sizes)
- 💻 Desktop computers (all resolutions)

### Mobile Features
- Hamburger menu navigation
- Touch-friendly buttons (44x44px minimum)
- Full-screen modals
- Single-column layouts
- Optimized forms

## 🗂️ Project Structure

```
revhire/
├── src/main/java/com/revhire/revhire/
│   ├── controller/          # REST API endpoints
│   ├── service/             # Business logic
│   ├── repository/          # Database access
│   ├── entity/              # JPA entities
│   ├── dto/                 # Data transfer objects
│   ├── security/            # JWT & security config
│   └── exception/           # Custom exceptions
├── frontend/
│   └── src/app/
│       ├── components/      # Angular components
│       ├── services/        # HTTP services
│       ├── models/          # TypeScript interfaces
│       └── guards/          # Route guards
└── docs/                    # Documentation
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:
- Tokens expire after 24 hours
- Stored in browser localStorage
- Automatically included in API requests
- Role-based access control (JOB_SEEKER, EMPLOYER)

## 📊 Database Schema

See [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for complete schema details.

### Key Tables
- `users` - User accounts
- `employers` - Employer profiles
- `jobs` - Job postings
- `resumes` - Resume information
- `education`, `experience`, `skills`, `certifications` - Resume sections
- `job_applications` - Job applications
- `notifications` - User notifications
- `saved_jobs` - Saved jobs by job seekers

## 🔗 API Documentation

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for complete API reference.

### Base URL
```
http://localhost:8080/api
```

### Main Endpoints
- `/auth/*` - Authentication
- `/jobs/*` - Job management
- `/applications/*` - Application management
- `/jobseeker/*` - Job seeker operations
- `/notifications/*` - Notifications

## 🧪 Testing

### Backend Testing
```bash
mvnw test
```

### Frontend Testing
```bash
cd frontend
npm test
```

### API Testing
Import the Postman collection from [POSTMAN_COLLECTION.md](POSTMAN_COLLECTION.md)

## 🎨 UI/UX Features

- Clean and modern interface
- Intuitive navigation
- Real-time notifications
- Form validation
- Loading states
- Error handling
- Success messages
- Responsive modals
- Professional comment system

## 🔧 Configuration

### Backend Configuration
Edit `src/main/resources/application.properties`:
```properties
# Server
server.port=8080

# Database
spring.datasource.url=jdbc:mysql://localhost:3306/revhire
spring.datasource.username=root
spring.datasource.password=password

# JWT
jwt.secret=your-secret-key
jwt.expiration=86400000

# File Upload
spring.servlet.multipart.max-file-size=2MB
spring.servlet.multipart.max-request-size=2MB
```

### Frontend Configuration
Edit `frontend/src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api'
};
```

## 📝 User Roles

### Job Seeker
- Can create and manage resume
- Can search and apply for jobs
- Can track applications
- Can save jobs
- Receives notifications

### Employer
- Can post and manage jobs
- Can view applicants
- Can shortlist/reject applications
- Can add comments
- Receives application notifications

## 🐛 Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify database credentials
- Check port 8080 is available

### Frontend won't start
- Run `npm install` in frontend directory
- Check Node.js version (18+)
- Check port 4200 is available

### Can't login
- Check backend is running
- Verify database connection
- Check browser console for errors

### Resume not saving
- Check file size (max 2MB)
- Verify file type (PDF/DOCX only)
- Check backend logs

## 📄 License

This project is for educational purposes.

## 👥 Contributors

- Developed as a full-stack job portal application

## 📞 Support

For issues or questions, please check the documentation files:
- [QUICK_START.md](QUICK_START.md) - Quick start guide
- [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) - Database structure
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
- [ER_DIAGRAM.md](ER_DIAGRAM.md) - Entity relationship diagram

## 🎯 Future Enhancements

- Email notifications
- Advanced search filters
- Resume templates
- Interview scheduling
- Chat functionality
- Analytics dashboard
- Mobile app
- Social media integration

---

**Built with ❤️ using Spring Boot and Angular by vivek**
