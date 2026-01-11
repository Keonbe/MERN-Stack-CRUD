import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Delete() {
    const [employee, setEmployee] = useState(null);
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:3001/employees/${id}`)
            .then((result) => {
                console.log(result);
                setEmployee(result.data);
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Failed to fetch employee." });
            });
    }, [id]);

    const handleDelete = () => {
        axios.delete(`http://localhost:3001/employees/${id}`)
            .then((result) => {
                console.log(result);
                setMsg({ type: "success", text: "Employee deleted successfully." });
                setTimeout(() => navigate("/home"), 1500);
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Delete failed." });
            });
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h3 className="card-title mb-3">Delete Employee</h3>

                            {msg && (
                                <div className={`alert alert-${msg.type} py-2`} role="alert">
                                    {msg.text}
                                </div>
                            )}

                            {employee && (
                                <div className="mb-4">
                                    <p className="text-muted">
                                        Are you sure you want to delete this employee?
                                    </p>
                                    <div className="card bg-light">
                                        <div className="card-body">
                                            <p className="mb-2">
                                                <strong>Name:</strong> {employee.name}
                                            </p>
                                            <p className="mb-0">
                                                <strong>Email:</strong> {employee.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="d-flex">
                                <button 
                                    type="button" 
                                    className="btn btn-danger me-2"
                                    onClick={handleDelete}
                                >
                                    Delete
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary"
                                    onClick={() => navigate("/home")}
                                >
                                    Cancel
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
