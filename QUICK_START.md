# Quick Start Guide - RevHire

Get the RevHire application up and running in 5 minutes!

## Prerequisites

- ✅ Java 17 or higher
- ✅ Node.js 18+ and npm
- ✅ MySQL 8.0+
- ✅ Maven 3.6+

## Step 1: Database Setup (2 minutes)

### Create Database
```sql
CREATE DATABASE revhire;
```

### Configure Database Connection
Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/revhire
spring.datasource.username=root
spring.datasource.password=your_password
```

## Step 2: Start Backend (1 minute)

```bash
# From project root directory
mvnw spring-boot:run
```

✅ Backend running on: **http://localhost:8080**

## Step 3: Start Frontend (2 minutes)

```bash
# Open new terminal
cd frontend

# Install dependencies (first time only)
npm install

# Start development server
npm start
```

✅ Frontend running on: **http://localhost:4200**

## Step 4: Access Application

Open browser and go to: **http://localhost:4200**

## Quick Test

### Register as Job Seeker
1. Click "Register as Job Seeker"
2. Fill in details:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
   - Phone: 1234567890
   - Location: New York
3. Click "Register"
4. Login with credentials

### Create Resume
1. Go to "Resume" from dashboard
2. Add objective, education, experience, skills
3. Or upload a PDF/DOCX resume

### Browse and Apply for Jobs
1. Click "Browse Jobs"
2. View job details
3. Click "Apply Now"
4. Submit application

### Register as Employer
1. Logout
2. Click "Register as Employer"
3. Fill in company details
4. Login and post a job

## Common Commands

### Backend
```bash
# Start backend
mvn spring-boot:run

# Run tests
mvn test

# Clean and build
mvn clean install
```

### Frontend
```bash
# Install dependencies
npm install

# Start dev server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## Default Ports

- **Backend**: http://localhost:8080
- **Frontend**: http://localhost:4200
- **MySQL**: localhost:3306

## Troubleshooting

### Backend Issues

**Port 8080 already in use**
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:8080 | xargs kill -9
```

**Database connection error**
- Check MySQL is running
- Verify credentials in application.properties
- Ensure database 'revhire' exists

### Frontend Issues

**Port 4200 already in use**
```bash
# Kill process on port 4200
# Windows
netstat -ano | findstr :4200
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:4200 | xargs kill -9
```

**npm install fails**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Testing the Application

### Test as Job Seeker
1. ✅ Register account
2. ✅ Create resume
3. ✅ Browse jobs
4. ✅ Apply for job
5. ✅ Check notifications
6. ✅ View applications

### Test as Employer
1. ✅ Register company
2. ✅ Post job
3. ✅ View applications
4. ✅ Shortlist/reject candidates
5. ✅ View applicant profiles

## Mobile Testing

### Test on Mobile Device
1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. On mobile browser, go to:
   ```
   http://[YOUR-IP]:4200
   ```
   Example: `http://192.168.1.100:4200`

3. Test hamburger menu and responsive features

## Next Steps

- 📖 Read [README.md](README.md) for full documentation
- 🗄️ Check [DATABASE_SCHEMA.md](DATABASE_SCHEMA.md) for database structure
- 🔗 See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- 📊 View [ER_DIAGRAM.md](ER_DIAGRAM.md) for entity relationships

## Quick Reference

### Sample Credentials (After Registration)
```
Job Seeker:
Email: jobseeker@example.com
Password: password123

Employer:
Email: employer@example.com
Password: password123
```

### API Base URL
```
http://localhost:8080/api
```

### Key Features
- ✅ Resume builder with multiple sections
- ✅ File upload (PDF/DOCX, max 2MB)
- ✅ Job search and filters
- ✅ Application tracking
- ✅ In-app notifications
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Comment system for employers

## Support

If you encounter any issues:
1. Check backend console for errors
2. Check browser console (F12) for frontend errors
3. Verify database connection
4. Ensure all ports are available
5. Check the troubleshooting section above

---

**Ready to go! 🚀**

Start by registering as a Job Seeker or Employer and explore the features!
