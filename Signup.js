import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaChartLine
} from "react-icons/fa";


function Signup() {


    const navigate = useNavigate();


    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [loading, setLoading] = useState(false);



    async function handleSignup(e) {


        e.preventDefault();


        setError("");
        setSuccess("");


        if(password !== confirmPassword) {

            setError(
                "Passwords do not match"
            );

            return;
        }


        setLoading(true);



        try {


            const response = await fetch(
                "http://127.0.0.1:8000/signup",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        name,
                        email,
                        password
                    })

                }
            );


            const data = await response.json();



            if(response.ok) {


                setSuccess(
                    "Account created successfully! Redirecting..."
                );


                setTimeout(() => {

                    navigate("/");

                }, 2000);


            } else {


                setError(
                    data.detail || "Signup failed"
                );
            }



        } catch(err) {


            setError(
                "Cannot connect to server"
            );
        }


        setLoading(false);

    }




    return (


        <div className="auth-container">


            {/* LEFT PANEL */}


            <div className="auth-image">


                <div className="logo">

                    <FaChartLine />

                    <h1>
                        FinWise
                    </h1>

                </div>



                <h2>
                    Start Your Financial Journey
                </h2>


                <p>

                    Join thousands of users who use FinWise
                    to understand spending, improve savings,
                    and achieve their financial goals.

                </p>



                <div className="finance-icons">

                    🚀 💰 📈 💎

                </div>



            </div>




            {/* RIGHT PANEL */}


            <div className="auth-form-container">


                <form
                    className="auth-card"
                    onSubmit={handleSignup}
                >


                    <h1>
                        Create Account
                    </h1>


                    <p>
                        Begin managing your money today
                    </p>



                    {
                        error &&
                        <div className="error">
                            {error}
                        </div>
                    }



                    {
                        success &&
                        <div className="success">
                            {success}
                        </div>
                    }




                    {/* Name */}


                    <div className="input-group">


                        <FaUser />


                        <input

                            type="text"

                            placeholder="Full Name"

                            value={name}

                            onChange={
                                e =>
                                setName(e.target.value)
                            }

                            required

                        />

                    </div>



                    {/* Email */}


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



                    {/* Password */}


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



                    {/* Confirm Password */}


                    <div className="input-group">


                        <FaLock />


                        <input

                            type="password"

                            placeholder="Confirm Password"

                            value={confirmPassword}

                            onChange={
                                e =>
                                setConfirmPassword(e.target.value)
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
                            ? "Creating Account..."
                            : "Create Account"
                        }


                    </button>




                    <div className="switch-auth">


                        Already have an account?


                        <Link to="/">
                            Login
                        </Link>


                    </div>


                </form>


            </div>


        </div>

    );

}


export default Signup;