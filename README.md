# Admin Dashboard - Project Management System

A comprehensive MERN stack application for managing project teams, employees, and project assignments with role-based access control.

## Features

### 🏠 Landing Page
- Two main login options: Admin and Project Head
- Modern, responsive design with Bootstrap

### 👑 Admin Dashboard
- **Project Head Management**: Create and manage project head accounts
- **Project Overview**: View all projects across the organization
- **User Management**: Monitor project heads and their activities

### 👨‍💼 Project Head Dashboard
- **Employee Management**: Create and manage employee accounts
- **Project Assignment**: Assign projects to employees with dates and status
- **Project Tracking**: Monitor project progress and update status
- **Team Overview**: View all employees under their supervision

### 🔐 Authentication & Security
- JWT-based authentication
- Role-based access control (Admin/Project Head)
- Secure password hashing with bcrypt
- Protected API endpoints

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **express-validator** for input validation

### Frontend
- **React.js** with Hooks
- **React Router** for navigation
- **Bootstrap 5** for responsive UI
- **Axios** for API communication

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd admin-dashboard
```

### 2. Install backend dependencies
```bash
npm install
```

### 3. Install frontend dependencies
```bash
cd client
npm install
cd ..
```

### 4. Environment Setup
Create a `.env` file in the root directory:
```env
MONGODB_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

### 5. Start MongoDB
Make sure MongoDB is running on your system or update the MONGODB_URI in `.env` to point to your MongoDB instance.

### 6. Run the application

#### Development Mode
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
npm run client
```

#### Production Mode
```bash
# Build the frontend
npm run build

# Start the server
npm start
```

## API Endpoints

### Authentication
- `POST /api/admin/login` - Admin login
- `POST /api/projecthead/login` - Project Head login

### Admin Routes (Protected)
- `POST /api/projecthead` - Create Project Head
- `GET /api/projecthead` - Get all Project Heads
- `GET /api/project` - Get all Projects

### Project Head Routes (Protected)
- `POST /api/employee` - Create Employee
- `GET /api/employee` - Get all Employees
- `POST /api/project` - Assign Project
- `GET /api/project` - Get assigned Projects
- `PUT /api/project/:id` - Update Project Status

## Database Models

### Admin
- name, email, password, createdAt

### ProjectHead
- name, email, phone, city, password, createdAt

### Employee
- name, email, phone, city, password, createdBy (ProjectHead ID), createdAt

### Project
- title, description, employeeEmail, startDate, endDate, workingStatus, assignedBy (ProjectHead ID), createdAt

## Usage Guide

### 1. Initial Setup
- Start the application
- Navigate to the landing page
- Use the Admin login to create the first admin account

### 2. Admin Workflow
- Login as Admin
- Create Project Head accounts
- Monitor all projects and project heads
- View project status across the organization

### 3. Project Head Workflow
- Login as Project Head
- Create Employee accounts
- Assign projects to employees
- Track project progress and update status

### 4. Project Status Management
- **Pending**: Project is assigned but not started
- **In Progress**: Project is currently being worked on
- **Completed**: Project has been finished

## Security Features

- Password hashing with bcrypt
- JWT token expiration (1 hour)
- Input validation and sanitization
- Role-based API access control
- Secure HTTP headers

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.

---

**Note**: This is a development version. For production use, ensure proper security measures, environment variables, and database security configurations are in place.
