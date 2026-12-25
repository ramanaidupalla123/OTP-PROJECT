
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { resetPassword } from "./API/authApi";
import "./PasswordReset.css";

const ResetPassword = () => {

    const navigate = useNavigate();

    const email = sessionStorage.getItem("resetEmail");
    const resetToken = sessionStorage.getItem("resetToken");

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    React.useEffect(() => {

        if (!email || !resetToken) {
            navigate("/forgot-password", { replace: true });
        }

    }, [email, resetToken, navigate]);

    const handleResetPassword = async (e) => {

        e.preventDefault();

        setMessage("");

        if (newPassword.length < 8) {
            setMessage("Password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setMessage("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {

            const data = await resetPassword(
                resetToken,
                newPassword
            );

            // Remove temporary reset details
            sessionStorage.removeItem("resetEmail");
            sessionStorage.removeItem("resetToken");
            sessionStorage.removeItem("otpExpiry");

            alert(data.message || "Password reset successfully!");

            navigate("/login", { replace: true });

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Password reset failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    if (!email || !resetToken) {
        return null;
    }

    return (
        <div className="reset-container">

            <div className="reset-card">

                <div className="reset-icon">🔑</div>

                <h2>Reset Password</h2>

                <p className="reset-subtitle">
                    Create a new password for your account.
                </p>

                <div className="verified-email">
                    <span>Verified Email</span>
                    <strong>{email}</strong>
                </div>

                <form onSubmit={handleResetPassword}>

                    <div className="reset-input-group">

                        <label>New Password</label>

                        <input
                            type="password"
                            placeholder="Enter new password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            minLength={8}
                            required
                        />

                    </div>

                    <div className="reset-input-group">

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            placeholder="Confirm new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            minLength={8}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="reset-btn"
                        disabled={loading}
                    >
                        {loading ? "Resetting Password..." : "Reset Password"}
                    </button>

                </form>

                {message && (
                    <p className="reset-error">{message}</p>
                )}

            </div>

        </div>
    );
};

export default ResetPassword;
