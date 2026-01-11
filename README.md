# MERN Stack CRUD Application

A full-stack MERN (MongoDB, Express, React, Node.js) application demonstrating a complete CRUD system for managing employee records with user authentication.

## 📚 Learning Resources

This project was built following these excellent YouTube tutorials:

1. **[MERN Stack Tutorial - Part 1](https://www.youtube.com/watch?v=JDLheeh6qX4)** - Setup and Backend. Login and Registration Functionality
2. **[MERN Stack Tutorial - Part 2](https://www.youtube.com/watch?v=enOsPhp2Z6Q)** - Frontend & Full Integration; Create, Read, Update and Delete Employees (CRUD)

## 🚀 Quick Start

### Prerequisites
- Node.js and npm
- MongoDB (running on `localhost:27017`)
- MongoDB Compass (optional, for GUI management)

### Installation

1. **Clone and navigate to the project:**
   ```bash
   cd "MERN Stack CRUD"
   ```

2. **Setup Backend:**
   ```bash
   cd server
   npm install
   npm start
   ```
   Backend will run on `http://localhost:3001`

3. **Setup Frontend (in a new terminal):**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

4. **Open in Browser:**
   ```
   http://localhost:5173
   ```

## 📋 Project Overview

This is a full-stack MERN application that demonstrates a complete CRUD (Create, Read, Update, Delete) system for managing employee records. The project includes user authentication via login/registration and employee management features.

**Technology Stack:**
- **Frontend:** React with Vite, React Router, Axios, Bootstrap CSS
- **Backend:** Node.js with Express
- **Database:** MongoDB
- **Port:** Frontend runs on 5173 (Vite), Backend runs on 3001

### Database Schema

**Employee Model** - `server/models/Employee.js`
```javascript
{
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
}
```

**Database Name:** `employee`  
**Collection Name:** `employees`

## 📁 Project Structure

```
MERN Stack CRUD/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── App.jsx                 # Main router component
│   │   ├── Login.jsx               # Login page
│   │   ├── Signup.jsx              # Registration page
│   │   ├── Home.jsx                # Employee list display
│   │   ├── Create.jsx              # Add new employee
│   │   ├── Edit.jsx                # Edit employee details
│   │   ├── Delete.jsx              # Delete employee confirmation
│   │   ├── main.jsx                # Entry point
│   │   └── assets/                 # Images/assets folder
│   ├── index.html                  # HTML template
│   ├── package.json                # Frontend dependencies
│   ├── vite.config.js              # Vite configuration
│   └── eslint.config.js            # ESLint configuration
│
└── server/                          # Node.js/Express Backend
    ├── index.js                    # Main server file with API endpoints
    ├── package.json                # Backend dependencies
    └── models/
        └── Employee.js             # MongoDB Employee schema/model
```

## 🔌 API Endpoints

### Base URL: `http://localhost:3001`

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/login` | Authenticate user with email & password |
| POST | `/register` | Create new user account |

### Employee Management (CRUD)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/employees` | Fetch all employees |
| GET | `/employees/:id` | Fetch single employee by ID |
| POST | `/employees` | Create new employee |
| PUT | `/employees/:id` | Update employee details |
| DELETE | `/employees/:id` | Delete employee |

**Note:** POST `/add-employee` is a deprecated duplicate endpoint. Use `POST /employees` instead.

### Request/Response Examples

**Login:**
```json
POST /login
{
  "email": "user@example.com",
  "password": "password123"
}

Response (200):
{
  "message": "Login successful",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "user@example.com"
  }
}
```

**Create Employee:**
```json
POST /employees
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "securepass123"
}

Response (201):
{
  "_id": "mongo_id",
  "name": "Jane Smith",
  "email": "jane@example.com",
  "password": "securepass123"
}
```

**Fetch All Employees:**
```json
GET /employees

Response (200):
[
  {
    "_id": "mongo_id_1",
    "name": "John Doe",
    "email": "john@example.com",
    "password": "pass123"
  },
  {
    "_id": "mongo_id_2",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "pass456"
  }
]
```

For complete API documentation with all endpoints, see [DOCUMENTATION.md](DOCUMENTATION.md).

## 🎨 Frontend Components

| Component | Purpose | Features |
|-----------|---------|----------|
| **App.jsx** | Main router | Manages all application routes |
| **Login.jsx** | User login | Email/password authentication |
| **Signup.jsx** | User registration | Create new employee accounts |
| **Home.jsx** | Employee dashboard | Display all employees in table |
| **Create.jsx** | Add employee form | Create new employee records |
| **Edit.jsx** | Edit employee form | Update existing employee info |
| **Delete.jsx** | Delete confirmation | Confirm before deletion |

## 🔄 User Flow

```mermaid
flowchart TD
    A["🚀 Landing Page"] --> B{User Action?}
    B -->|New User| C["📝 Signup"]
    B -->|Existing User| D["🔐 Login"]
    C --> E["✅ Account Created"]
    E --> D
    D --> F["🏠 Home<br/>Employee List"]
    F --> G{Action?}
    G -->|Add| H["➕ Create<br/>New Employee"]
    G -->|Edit| I["✏️ Edit<br/>Employee Details"]
    G -->|Delete| J["🗑️ Delete<br/>Confirmation"]
    H --> K["💾 Save to DB"]
    I --> K
    J --> K
    K --> F
    
    style A fill:#e1f5ff,stroke:#01579b,stroke-width:2px
    style C fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style D fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style F fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style H fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    style I fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    style J fill:#ffebee,stroke:#b71c1c,stroke-width:2px
    style K fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

## ✨ Features

- ✅ User authentication (Login/Signup)
- ✅ Create new employees
- ✅ View all employees in a responsive table
- ✅ Edit employee details
- ✅ Delete employees with confirmation
- ✅ MongoDB database integration
- ✅ RESTful API with Express
- ✅ Bootstrap styling
- ✅ Real-time state management with React hooks

## 🧪 Testing the Application

1. **Start MongoDB** - Ensure MongoDB is running
2. **Start Backend** - `cd server && npm start`
3. **Start Frontend** - `cd client && npm run dev` (in new terminal)
4. **Sign up** - Create a new account
5. **Log in** - Use your credentials
6. **Manage Employees:**
   - Click "Add Employee" to create new records
   - Click "Edit" to modify employee details
   - Click "Delete" to remove employees

## 📦 Dependencies

### Backend
```json
{
  "express": "^4.x.x",
  "mongoose": "^6.x.x",
  "cors": "^2.x.x",
  "nodemon": "^2.x.x"
}
```

### Frontend
```json
{
  "react": "^18.x.x",
  "react-router-dom": "^6.x.x",
  "axios": "^1.x.x",
  "bootstrap": "^5.x.x",
  "vite": "^4.x.x"
}
```

## ⚠️ Error Handling

| Status | Meaning | Common Causes |
|--------|---------|---------------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input, duplicate email |
| 401 | Unauthorized | Wrong credentials |
| 404 | Not Found | Employee ID doesn't exist |
| 500 | Server Error | MongoDB connection issues |

### Common Issues

**"Network Error" or "ERR_CONNECTION_REFUSED"**
- Ensure backend server is running on port 3001
- Check if MongoDB is running
- Check firewall settings

**"Failed to fetch employees"**
- Verify GET `/employees` endpoint is working
- Check MongoDB connection in server
- Check browser console for errors

**"Email already exists"**
- The email is already registered
- Use a different email address

For more troubleshooting, see [DOCUMENTATION.md](DOCUMENTATION.md).

## 🚀 Future Enhancements

- [ ] JWT authentication instead of plain credentials
- [ ] Password hashing with bcrypt
- [ ] Input validation on client and server
- [ ] Pagination for employee list
- [ ] Search/filter functionality
- [ ] User session management
- [ ] Environment variables for database connection
- [ ] Unit and integration tests
- [ ] Deployment to production (Vercel, Heroku, etc.)

## 📚 Full Documentation

For detailed API documentation, component descriptions, and setup instructions, see [DOCUMENTATION.md](DOCUMENTATION.md).

## 💡 Learning Outcomes

By building this project, you'll learn:
- ✅ Full-stack development with MERN
- ✅ RESTful API design with Express
- ✅ MongoDB database operations with Mongoose
- ✅ React hooks (useState, useEffect)
- ✅ React Router navigation
- ✅ HTTP requests with Axios
- ✅ Form handling and validation
- ✅ CORS implementation
- ✅ Component-based architecture
- ✅ State management patterns

## 🎓 Tutorial Credits

- Tutorial 1: [MERN Stack Tutorial - Part 1](https://www.youtube.com/watch?v=JDLheeh6qX4)
- Tutorial 2: [MERN Stack Tutorial - Part 2](https://www.youtube.com/watch?v=enOsPhp2Z6Q)

---

**Happy Coding! 🚀** Feel free to use this project as a learning resource or starting point for your own MERN applications.
