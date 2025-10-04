# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB running locally or MongoDB Atlas account

## Quick Setup

### 1. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Setup
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your-secret-key-here
PORT=5000
```

### 3. Setup Database & Admin User
```bash
npm run setup
```
This will create a default admin user:
- Email: `admin@example.com`
- Password: `admin123`

### 4. Start the Application

#### Option A: Development Mode (Two terminals)
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
npm run client
```

#### Option B: Production Mode
```bash
# Build frontend
npm run build

# Start server
npm start
```

### 5. Access the Application
- Open your browser and go to `http://localhost:3000`
- Login as admin using the credentials from step 3
- Start creating project heads and managing your system!

## Default Credentials
- **Admin**: admin@example.com / admin123
- **Project Heads**: Create through admin dashboard
- **Employees**: Create through project head dashboard

## Features to Try
1. **Admin Dashboard**: Create project head accounts
2. **Project Head Dashboard**: Create employees and assign projects
3. **Project Management**: Track project status and progress
4. **User Management**: Monitor team members and their activities

## Troubleshooting
- Make sure MongoDB is running
- Check that all dependencies are installed
- Verify environment variables are set correctly
- Check console for any error messages

Happy coding! 🚀
