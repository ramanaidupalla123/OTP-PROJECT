
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { verifyOTP } from "./API/authApi";
import "./PasswordReset.css";

const OtpVerification = () => {

    const navigate = useNavigate();

    const email = sessionStorage.getItem("resetEmail");

    const [otp, setOtp] = useState("");
    const [timeLeft, setTimeLeft] = useState(300);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        if (!email) {
            navigate("/forgot-password", { replace: true });
            return;
        }

        const expiry = Number(sessionStorage.getItem("otpExpiry"));

        if (!expiry) {
            navigate("/forgot-password", { replace: true });
            return;
        }

        const updateTimer = () => {

            const remaining = Math.max(
                0,
                Math.ceil((expiry - Date.now()) / 1000)
            );

            setTimeLeft(remaining);

        };

        updateTimer();

        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);

    }, [email, navigate]);

    const formatTime = (seconds) => {

        const minutes = Math.floor(seconds / 60);

        const remainingSeconds = seconds % 60;

        return `${String(minutes).padStart(2, "0")}:${String(
            remainingSeconds
        ).padStart(2, "0")}`;
    };

    const handleVerifyOTP = async (e) => {

        e.preventDefault();

        setMessage("");

        if (timeLeft <= 0) {
            setMessage("OTP expired. Please request a new OTP.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setMessage("Please enter a valid 6-digit OTP.");
            return;
        }

        setLoading(true);

        try {

            const data = await verifyOTP(email, otp);

            if (!data.resetToken) {
                throw new Error("Reset token was not received.");
            }

            // Save the reset token for the next page
            sessionStorage.setItem("resetToken", data.resetToken);

            navigate("/reset-password");

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                error.message ||
                "OTP verification failed."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="reset-container">

            <div className="reset-card">

                <div className="reset-icon">🔐</div>

                <h2>Verify Your Email</h2>

                <p className="reset-subtitle">
                    We've sent a 6-digit verification code to
                </p>

                <p className="email-display">
                    {email}
                </p>

                <form onSubmit={handleVerifyOTP}>

                    <div className="reset-input-group">

                        <label>Enter OTP</label>

                        <input
                            type="text"
                            inputMode="numeric"
                            placeholder="Enter 6-digit OTP"
                            value={otp}
                            onChange={(e) => {
                                const value = e.target.value.replace(/\D/g, "");
                                setOtp(value.slice(0, 6));
                            }}
                            maxLength={6}
                            required
                        />

                    </div>

                    <div className="timer-section">

                        <span>OTP expires in</span>

                        <strong className={timeLeft === 0 ? "expired" : ""}>
                            {formatTime(timeLeft)}
                        </strong>

                    </div>

                    <button
                        type="submit"
                        className="reset-btn"
                        disabled={loading || timeLeft === 0}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                {message && (
                    <p className="reset-error">{message}</p>
                )}

                {timeLeft === 0 && (
                    <button
                        className="secondary-btn"
                        onClick={() => navigate("/forgot-password")}
                    >
                        Request New OTP
                    </button>
                )}

                <p className="back-link">
                    <span onClick={() => navigate("/forgot-password")}>
                        Change Email
                    </span>
                </p>

            </div>

        </div>
    );
};

export default OtpVerification;
