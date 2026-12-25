import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        if (!token || !user) {
            navigate("/signup", { replace: true });
        }

    }, [navigate, token, user]);

    const handleLogout = () => {

        // Remove authentication details
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Navigate to Signup
        navigate("/signup", { replace: true });

    };

    if (!token || !user) {
        return null;
    }

    return (
        <div className="home-container">

            <div className="home-card">

                <h1>Welcome, {user.name}!</h1>

                <p>You have successfully logged in.</p>

                <div className="user-details">

                    <h3>User Details</h3>

                    <p>Name: {user.name}</p>

                    <p>Email: {user.email}</p>

                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>
    );
};

export default Home;