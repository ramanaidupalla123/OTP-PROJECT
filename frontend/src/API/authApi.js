
import axios from "axios";

const API = axios.create({
    baseURL: "https://otp-project-backend.onrender.com"
});

// Signup API
export const signupUser = async (userData) => {
    const response = await API.post("/signup", userData);
    return response.data;
};

// Login API
export const loginUser = async (userData) => {
    const response = await API.post("/login", userData);
    return response.data;
};

// Forgot Password API - Send OTP
export const forgotPassword = async (email) => {
    const response = await API.post(
        "/forgot-password",
        { email }
    );

    return response.data;
};

// Verify OTP API
export const verifyOTP = async (email, otp) => {
    const response = await API.post(
        "/verify-otp",
        { email, otp }
    );

    return response.data;
};

// Reset Password API
export const resetPassword = async (resetToken, newPassword) => {
    const response = await API.put(
        "/reset-password",
        {
            resetToken,
            newPassword
        }
    );

    return response.data;
};

export default API;
