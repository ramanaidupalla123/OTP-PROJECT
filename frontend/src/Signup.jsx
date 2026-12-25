import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signupUser } from "./API/authApi";
import "./Signup.css";

const Signup = () => {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignup = async (e) => {
        e.preventDefault();

        try {
            const data = await signupUser({
                name,
                email,
                password
            });

            setMessage(data.message);

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {

            setMessage(
                error.response?.data?.message || "Signup failed"
            );

        }
    };

    return (
        <div className="signup-container">

            <div className="signup-card">

                <h2>Create Account</h2>

                <p className="signup-subtitle">
                    Sign up to get started
                </p>

                <form onSubmit={handleSignup}>

                    <div className="input-group">

                        <label>Name</label>

                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <button type="submit" className="signup-btn">
                        Create Account
                    </button>

                </form>

                {message && (
                    <p className="signup-message">
                        {message}
                    </p>
                )}

                {/* Login Navigation */}

                <p className="login-link">

                    Already have an account?{" "}

                    <span onClick={() => navigate("/login")}>
                        Login
                    </span>

                </p>

            </div>

        </div>
    );
};

export default Signup;