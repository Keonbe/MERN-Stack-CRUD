import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Home() {
    const [employees, setEmployees] = useState([]);
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        axios.get("http://localhost:3001/employees")
            .then((result) => {
                console.log(result);
                setEmployees(result.data);
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Failed to fetch employees." });
            });
    }, []);

    const handleDelete = (id) => {
        axios.delete(`http://localhost:3001/employees/${id}`)
            .then((result) => {
                console.log(result);
                setMsg({ type: "success", text: "Employee deleted successfully." });
                setEmployees(employees.filter(emp => emp._id !== id));
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Delete failed." });
            });
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h3 className="card-title mb-0">Employees List</h3>
                                <button 
                                    className="btn btn-primary" 
                                    onClick={() => navigate("/create")}
                                >
                                    Add Employee
                                </button>
                            </div>

                            {msg && (
                                <div className={`alert alert-${msg.type} py-2`} role="alert">
                                    {msg.text}
                                </div>
                            )}

                            <div className="table-responsive">
                                <table className="table table-striped table-hover">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {employees.map((employee) => (
                                            <tr key={employee._id}>
                                                <td>{employee.name}</td>
                                                <td>{employee.email}</td>
                                                <td>
                                                    <button 
                                                        className="btn btn-sm btn-warning me-2"
                                                        onClick={() => navigate(`/edit/${employee._id}`)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button 
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => handleDelete(employee._id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
