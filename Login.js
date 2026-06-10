import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaEnvelope,
    FaLock,
    FaChartLine
} from "react-icons/fa";


function Login() {

    const navigate = useNavigate();


    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    async function handleLogin(e) {

        e.preventDefault();

        setError("");
        setLoading(true);


        try {

            const response = await fetch(
                "http://127.0.0.1:8000/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );


            const data = await response.json();


            if (response.ok) {


                localStorage.setItem(
                    "user",
                    JSON.stringify(data)
                );


                navigate("/dashboard");

            }
            else {

                setError(
                    data.detail || "Login failed"
                );
            }


        }
        catch (err) {

            setError(
                "Cannot connect to server"
            );

        }


        setLoading(false);

    }



    return (

        <div className="auth-container">


            {/* LEFT SIDE */}
            <div className="auth-image">


                <div className="logo">

                    <FaChartLine />

                    <h1>FinWise</h1>

                </div>


                <h2>
                    Manage Your Money Smarter
                </h2>


                <p>
                    Track expenses, monitor savings,
                    and receive intelligent financial
                    insights with AI assistance.
                </p>


                <div className="finance-icons">

                    💰 📊 📈 💳

                </div>


            </div>



            {/* RIGHT SIDE */}
            <div className="auth-form-container">


                <form
                    className="auth-card"
                    onSubmit={handleLogin}
                >

                    <h1>
                        Welcome Back
                    </h1>


                    <p>
                        Sign in to continue your journey
                    </p>



                    {error && (
                        <div className="error">
                            {error}
                        </div>
                    )}


                    <div className="input-group">

                        <FaEnvelope />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            onChange={
                                e =>
                                setEmail(e.target.value)
                            }
                            required
                        />

                    </div>



                    <div className="input-group">

                        <FaLock />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={
                                e =>
                                setPassword(e.target.value)
                            }
                            required
                        />

                    </div>



                    <button
                        className="auth-button"
                        disabled={loading}
                    >

                        {
                            loading
                            ? "Logging In..."
                            : "Login"
                        }

                    </button>



                    <div className="switch-auth">

                        Don't have an account?

                        <Link to="/signup">
                            Sign up
                        </Link>

                    </div>


                </form>


            </div>


        </div>
    );
}


export default Login;