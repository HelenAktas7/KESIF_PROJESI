import React, { useState } from "react";

export default function AdminLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        const response = await fetch("http://localhost:5000/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (!data.success) {
            setError("Kullanıcı adı veya şifre yanlış!");
            return;
        }

        localStorage.setItem("admin_token", data.token);

        window.location.href = "/admin/dashboard";
    };

    return (
        <div style={{ marginTop: "100px", textAlign: "center" }}>
            <h2>Admin Giriş</h2>
            <form onSubmit={handleLogin} style={{ display: "inline-block" }}>
                <input
                    type="text"
                    placeholder="Kullanıcı adı"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    style={{ display: "block", margin: "10px", padding: "10px" }}
                />
                <input
                    type="password"
                    placeholder="Şifre"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ display: "block", margin: "10px", padding: "10px" }}
                />
                {error && <p style={{ color: "red" }}>{error}</p>}
                <button
                    type="submit"
                    style={{ padding: "10px 20px", marginTop: "10px" }}
                >
                    Giriş Yap
                </button>
            </form>
        </div>
    );
}
