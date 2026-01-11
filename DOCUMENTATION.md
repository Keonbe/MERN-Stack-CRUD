# MERN Stack CRUD Application Documentation

## Project Overview
This is a full-stack MERN (MongoDB, Express, React, Node.js) application that demonstrates a complete CRUD (Create, Read, Update, Delete) system for managing employee records. The project includes user authentication via login/registration and employee management features.

**Technology Stack:**
- **Frontend:** React with Vite, React Router, Axios, Bootstrap CSS
- **Backend:** Node.js with Express
- **Database:** MongoDB
- **Port:** Frontend runs on 5173 (Vite), Backend runs on 3001

---

## Project Structure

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

---

## Installation & Setup

### Prerequisites
- Node.js and npm installed
- MongoDB installed and running on localhost:27017
- MongoDB Compass (optional, for GUI database management)

### Backend Setup
```bash
cd server
npm install
npm start
```
Server will run on `http://localhost:3001`

### Frontend Setup
```bash
cd client
npm install
npm run dev
```
Client will run on `http://localhost:5173`

---

## Database Schema

### Employee Model
**File:** `server/models/Employee.js`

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

---

## API Endpoints Documentation

### Base URL: `http://localhost:3001`

---

### 1. **User Authentication**

#### Login
- **Endpoint:** `POST /login`
- **Description:** Authenticates a user with email and password
- **Request Body:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "message": "Login successful",
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "user@example.com"
    }
  }
  ```
- **Error Response (401):**
  ```json
  {
    "message": "Invalid credentials"
  }
  ```
- **Frontend Usage:** [Login.jsx](Login.jsx)

---

#### Register (Signup)
- **Endpoint:** `POST /register`
- **Description:** Creates a new employee/user account
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Success Response (201):**
  ```json
  {
    "_id": "mongo_id",
    "name": "John Doe",
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Error Response (400):**
  ```json
  {
    "error": "Email already exists"
  }
  ```
- **Frontend Usage:** [Signup.jsx](Signup.jsx)

---

### 2. **Employee Management (CRUD Operations)**

#### Create Employee
- **Endpoint:** `POST /employees`
- **Description:** Adds a new employee to the database
- **Request Body:**
  ```json
  {
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "securepass123"
  }
  ```
- **Success Response (201):**
  ```json
  {
    "_id": "mongo_id",
    "name": "Jane Smith",
    "email": "jane@example.com",
    "password": "securepass123"
  }
  ```
- **Error Response (400):** Returns error message
- **Frontend Usage:** [Create.jsx](Create.jsx) - "Add Employee" form

---

#### Read All Employees
- **Endpoint:** `GET /employees`
- **Description:** Retrieves all employees from the database
- **Request Body:** None
- **Success Response (200):**
  ```json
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
- **Error Response (400):** Returns error message
- **Frontend Usage:** [Home.jsx](Home.jsx) - Displays employee list in table

---

#### Read Single Employee
- **Endpoint:** `GET /employees/:id`
- **Description:** Retrieves a specific employee by ID
- **URL Parameter:** `id` - MongoDB employee ID
- **Request Body:** None
- **Success Response (200):**
  ```json
  {
    "_id": "mongo_id",
    "name": "John Doe",
    "email": "john@example.com",
    "password": "pass123"
  }
  ```
- **Error Response (404):**
  ```json
  {
    "error": "Employee not found"
  }
  ```
- **Frontend Usage:** [Edit.jsx](Edit.jsx) & [Delete.jsx](Delete.jsx) - Fetch employee data

---

#### Update Employee
- **Endpoint:** `PUT /employees/:id`
- **Description:** Updates an existing employee's information
- **URL Parameter:** `id` - MongoDB employee ID
- **Request Body:**
  ```json
  {
    "name": "John Updated",
    "email": "john.updated@example.com",
    "password": "newpassword123"
  }
  ```
- **Success Response (200):**
  ```json
  {
    "_id": "mongo_id",
    "name": "John Updated",
    "email": "john.updated@example.com",
    "password": "newpassword123"
  }
  ```
- **Error Response (400):** Returns error message
- **Frontend Usage:** [Edit.jsx](Edit.jsx) - "Update" form submission

---

#### Delete Employee
- **Endpoint:** `DELETE /employees/:id`
- **Description:** Removes an employee from the database
- **URL Parameter:** `id` - MongoDB employee ID
- **Request Body:** None
- **Success Response (200):**
  ```json
  {
    "message": "Employee deleted",
    "employee": {
      "_id": "mongo_id",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
  ```
- **Error Response (400):** Returns error message
- **Frontend Usage:** [Delete.jsx](Delete.jsx) - Delete confirmation page; [Home.jsx](Home.jsx) - Delete button in table

---

#### Alternative Create Employee
- **Endpoint:** `POST /add-employee`
- **Description:** Duplicate endpoint for creating employees (same functionality as `POST /employees`)
- **Status:** Deprecated - Use `POST /employees` instead
- **Request Body:**
  ```json
  {
    "name": "Employee Name",
    "email": "employee@example.com",
    "password": "password123"
  }
  ```

---

## Frontend Components Documentation

### App.jsx
**Purpose:** Main application router that manages all routes
**Routes Defined:**
- `/register` → Signup component (default landing page)
- `/login` → Login component
- `/home` → Home component (employee list)
- `/create` → Create component (add new employee)
- `/edit/:id` → Edit component (edit employee)
- `/delete/:id` → Delete component (delete confirmation)
- `/` → Redirect to Signup

---

### Login.jsx
**Purpose:** User login page
**Features:**
- Email and password input fields
- Validates credentials against database
- Redirects to `/home` on successful login
- Shows error message on invalid credentials
**API Calls:** `POST /login`

---

### Signup.jsx
**Purpose:** User registration page
**Features:**
- Email and password input fields
- Creates new employee account in database
- Shows success/error messages
**API Calls:** `POST /register`

---

### Home.jsx
**Purpose:** Main dashboard displaying all employees
**Features:**
- Displays employee list in a responsive table
- Shows name and email for each employee
- "Add Employee" button to navigate to Create page
- Edit button to navigate to Edit page for each employee
- Delete button to call delete API directly
**API Calls:** 
- `GET /employees` (on component mount)
- `DELETE /employees/:id` (on delete button click)

---

### Create.jsx
**Purpose:** Add new employee form
**Features:**
- Three input fields: name, email, password
- Form submission creates new employee
- Redirects to `/home` on success
- Shows success/error messages
**API Calls:** `POST /employees`

---

### Edit.jsx
**Purpose:** Edit existing employee information
**Features:**
- Fetches employee data using ID from URL params
- Pre-fills form with existing employee data
- Updates employee on form submission
- Redirects to `/home` on success
- Shows success/error messages
**API Calls:** 
- `GET /employees/:id` (on component mount)
- `PUT /employees/:id` (on form submission)

---

### Delete.jsx
**Purpose:** Confirmation page before deleting an employee
**Features:**
- Displays employee details (name, email) for confirmation
- Fetches employee data on component mount
- Delete button triggers deletion
- Auto-redirects to `/home` after deletion
- Shows success/error messages
**API Calls:** 
- `GET /employees/:id` (on component mount)
- `DELETE /employees/:id` (on delete button click)

---

## User Flow Diagram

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
    
    style A fill:#e1f5ff
    style C fill:#fff3e0
    style D fill:#fff3e0
    style F fill:#e8f5e9
    style H fill:#f3e5f5
    style I fill:#f3e5f5
    style J fill:#ffebee
    style K fill:#fce4ec
```

---

## Error Handling

All endpoints return appropriate HTTP status codes:

| Status | Meaning | Common Causes |
|--------|---------|---------------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input, duplicate email |
| 401 | Unauthorized | Wrong credentials |
| 404 | Not Found | Employee ID doesn't exist |
| 500 | Server Error | MongoDB connection issues |

---

## Testing the Application

### Step 1: Start MongoDB
Ensure MongoDB is running on `localhost:27017`

### Step 2: Start Backend Server
```bash
cd server
npm start
```

### Step 3: Start Frontend
```bash
cd client
npm run dev
```

### Step 4: Test Workflow
1. Go to `http://localhost:5173`
2. Sign up a new account
3. Log in with credentials
4. Add employees
5. View employee list on Home page
6. Edit employee details
7. Delete employees

---

## Files Created & Modified

### Files Created:
- `server/index.js` - Backend server with all API endpoints
- `server/models/Employee.js` - MongoDB schema
- `client/src/App.jsx` - Router setup
- `client/src/Login.jsx` - Login page
- `client/src/Signup.jsx` - Registration page
- `client/src/Home.jsx` - Employee list
- `client/src/Create.jsx` - Add employee form
- `client/src/Edit.jsx` - Edit employee form
- `client/src/Delete.jsx` - Delete confirmation

### Key Dependencies:

**Backend (server/package.json):**
- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - Cross-origin requests
- `dotenv` - Environment variables

**Frontend (client/package.json):**
- `react` - UI library
- `react-router-dom` - Client-side routing
- `axios` - HTTP requests
- `bootstrap` - CSS framework
- `vite` - Build tool

---

## Future Enhancements
- Add JWT authentication instead of plain credentials
- Hash passwords using bcrypt
- Add input validation on both client and server
- Add pagination for employee list
- Add search/filter functionality
- Add user session management
- Add environment variables for database connection

---

## Troubleshooting

### "Network Error" or "ERR_CONNECTION_REFUSED"
- Ensure backend server is running on port 3001
- Check if MongoDB is running
- Check firewall settings

### "Failed to fetch employees"
- Verify GET `/employees` endpoint is working
- Check MongoDB connection in server
- Check browser console for errors

### "Employee not found"
- Verify the employee ID is correct
- Check if employee exists in MongoDB

### "Email already exists"
- The email is already registered in the database
- Use a different email

---

## Version Information
- Created: January 11, 2026
- MERN Stack Version: Latest stable
- React Version: 18+
- Node.js: 14+
