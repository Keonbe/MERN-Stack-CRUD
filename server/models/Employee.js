const mongoose = require('mongoose'); // Import mongoose

// Define the Employee schema
const EmployeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
});

const EmployeeModel = mongoose.model('Employee', EmployeeSchema); // Create the model
module.exports = EmployeeModel; // Export the model