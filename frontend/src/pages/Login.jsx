import { useState } from "react";
import API from "../services/api";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const res = await API.post("/login", { email, password });
        localStorage.setItem("token", res.data.token);
        window.location.href = "/dashboard";
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <div className="bg-white p-8 rounded-xl shadow w-80">
                <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>

                <input
                    className="border p-2 mb-3 w-full rounded"
                    placeholder="Email"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    className="border p-2 mb-4 w-full rounded"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="bg-blue-500 text-white w-full py-2 rounded"
                >
                    Se connecter
                </button>
            </div>
        </div>
    );
}