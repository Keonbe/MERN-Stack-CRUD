// set up server/index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const EmployeeModel = require('./models/Employee');

// Create Express app
const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/employee');

// Login endpoint
app.post("/login", (req, res) => {
    const { email, password } = req.body;
    EmployeeModel.findOne({ email, password })
        .then(user => {
            if (user) {
                return res.status(200).json({ message: "Login successful", user });
            }
            return res.status(401).json({ message: "Invalid credentials" });
        })
        .catch(err => {
            console.error(err);
            return res.status(500).json({ message: "Server error" });
        });
});

// Registration endpoint
app.post('/register', (req, res) => {
    EmployeeModel.create(req.body)
        .then(user => res.status(201).json(user))
        .catch(err => res.status(400).json({ error: err.message }));
});

// Start the server
app.listen(3001, () => {
    console.log('SERVER IS RUNNING on port 3001');
});

// Part I Above
// Part II Below

// POST - Create new employee
app.post('/add-employee', (req, res) => {
    EmployeeModel.create(req.body)
        .then(employee => res.status(201).json(employee))
        .catch(err => res.status(400).json({ error: err.message }));
});

// GET all employees
app.get('/employees', (req, res) => {
    EmployeeModel.find()
        .then(employees => res.status(200).json(employees))
        .catch(err => res.status(400).json({ error: err.message }));
});

// GET single employee by ID
app.get('/employees/:id', (req, res) => {
    EmployeeModel.findById(req.params.id)
        .then(employee => {
            if (!employee) {
                return res.status(404).json({ error: "Employee not found" });
            }
            res.status(200).json(employee);
        })
        .catch(err => res.status(400).json({ error: err.message }));
});

// PUT - Update employee by ID
app.put('/employees/:id', (req, res) => {
    EmployeeModel.findByIdAndUpdate(req.params.id, req.body, { new: true })
        .then(employee => res.status(200).json(employee))
        .catch(err => res.status(400).json({ error: err.message }));
});

// DELETE - Delete employee by ID
app.delete('/employees/:id', (req, res) => {
    EmployeeModel.findByIdAndDelete(req.params.id)
        .then(employee => res.status(200).json({ message: "Employee deleted", employee }))
        .catch(err => res.status(400).json({ error: err.message }));
});

// POST - Create new employee (Signup)
app.post('/employees', (req, res) => {
    EmployeeModel.create(req.body)
        .then(employee => res.status(201).json(employee))
        .catch(err => res.status(400).json({ error: err.message }));
});
