import React, { useState } from "react";
import './LoginPopup.css';
import '../Popup/Popup.css';
import RegisterPopup from "../RegisterPopup/RegisterPopup";

export default function LoginPopup({ onClose, onSuccess }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showRegister, setShowRegister] = useState(false);

    const handleLogin = async () => {
        setError("");

        try {
            const response = await fetch("http://localhost:8000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await response.json();

            console.log("LOGIN RESPONSE:", data);

            if (response.ok && data.status === "success") {
                alert("Login successful!");
                onSuccess(data.data);
            } else {
                setError(
                    data.message ||
                    data.data?.message ||
                    "Invalid username or password"
                );
            }

        } catch (err) {
            console.error("LOGIN ERROR:", err);
            setError("Server error: " + err.message);
        }
    };

    if (showRegister) {
        return (
            <RegisterPopup
                onClose={() => setShowRegister(false)}
                onRegisterSuccess={(msg) => {
                    setShowRegister(false);
                    onSuccess(msg);
                }}
            />
        );
    }

    return (
        <div className="popup-overlay">
            <div className="popup">
                <button className="close-button" onClick={onClose}>
                    ×
                </button>

                <h2>Login</h2>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {error && <p className="error">{error}</p>}

                <button className="btn" onClick={handleLogin}>
                    Login
                </button>

                <button
                    className="btn"
                    onClick={() => setShowRegister(true)}
                >
                    Register
                </button>
            </div>
        </div>
    );
}