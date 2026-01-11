import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Edit() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState(null);
    const navigate = useNavigate();
    const { id } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:3001/employees/${id}`)
            .then((result) => {
                console.log(result);
                setName(result.data.name);
                setEmail(result.data.email);
                setPassword(result.data.password);
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Failed to fetch employee." });
            });
    }, [id]);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:3001/employees/${id}`, { name, email, password })
            .then((result) => {
                console.log(result);
                setMsg({ type: "success", text: "Employee updated successfully." });
                navigate("/home");
            })
            .catch((err) => {
                console.log(err);
                setMsg({ type: "danger", text: "Update failed." });
            });
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h3 className="card-title mb-3">Edit Employee</h3>

                            {msg && (
                                <div className={`alert alert-${msg.type} py-2`} role="alert">
                                    {msg.text}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        name="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="form-control"
                                        placeholder="Enter employee name"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        name="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter employee email"
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        name="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter employee password"
                                    />
                                </div>

                                <div className="d-flex">
                                    <button type="submit" className="btn btn-success me-2">
                                        Update
                                    </button>
                                    <button 
                                        type="button" 
                                        className="btn btn-secondary"
                                        onClick={() => navigate("/home")}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
