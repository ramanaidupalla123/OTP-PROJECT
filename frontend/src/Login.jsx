
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "./API/authApi";
import "./Login.css";

const Login = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const data = await loginUser({
                email,
                password
            });

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            navigate("/home");

        } catch (error) {

            setMessage(
                error.response?.data?.message || "Login failed"
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <div className="auth-icon">🔐</div>

                <h2>Welcome Back</h2>

                <p className="login-subtitle">
                    Login to your account
                </p>

                <form onSubmit={handleLogin}>

                    <div className="login-input-group">

                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="login-input-group">

                        <label>Password</label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                    </div>

                    <div className="forgot-password-link">

                        <span onClick={() => navigate("/forgot-password")}>
                            Forgot Password?
                        </span>

                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                {message && (
                    <p className="login-message">{message}</p>
                )}

                <p className="signup-link">
                    Don't have an account?{" "}
                    <span onClick={() => navigate("/signup")}>
                        Signup
                    </span>
                </p>

            </div>

        </div>
    );
};

export default Login;
