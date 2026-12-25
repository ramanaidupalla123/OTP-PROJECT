
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { forgotPassword } from "./API/authApi";
import "./PasswordReset.css";

const ForgotPassword = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSendOTP = async (e) => {

        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const normalizedEmail = email;

            await forgotPassword(normalizedEmail);

            // Save email for the next page
            sessionStorage.setItem("resetEmail", normalizedEmail);

            // OTP countdown expiry
            sessionStorage.setItem(
                "otpExpiry",
                Date.now() + 5 * 60 * 1000
            );

            navigate("/verify-otp");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Unable to send OTP. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="reset-container">

            <div className="reset-card">

                <div className="reset-icon">✉️</div>

                <h2>Forgot Password?</h2>

                <p className="reset-subtitle">
                    Don't worry! Enter your registered email address.
                    We'll send you a verification code.
                </p>

                <form onSubmit={handleSendOTP}>

                    <div className="reset-input-group">

                        <label>Email Address</label>

                        <input
                            type="email"
                            placeholder="Enter your registered email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="reset-btn"
                        disabled={loading}
                    >
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>

                </form>

                {message && (
                    <p className="reset-error">{message}</p>
                )}

                <p className="back-link">
                    Remember your password?{" "}
                    <span onClick={() => navigate("/login")}>
                        Back to Login
                    </span>
                </p>

            </div>

        </div>
    );
};

export default ForgotPassword;
