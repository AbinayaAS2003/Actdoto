import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup(props) {

    const navigate = useNavigate();

    const [eUsername, setEusername] = useState("");
    const [ePassword, setEpassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");

    const users = props.users;
    const setUsers = props.setUsers;

    const handleClick = () => {

        if (ePassword !== confirmPassword) {
            setError("Password and Confirm Password do not match");
            return;
        }

        setUsers([...users, { username: eUsername, password: ePassword }])

        console.log("finished")

        navigate('/login')
    }

    return (

        <div className="flex justify-center items-center min-h-screen bg-gray-100">

            <div className="bg-green-50 shadow-lg rounded-xl p-8 w-[350px]">

                <h1 className="text-3xl font-bold text-center text-green-600">
                    Sign Up
                </h1>

                <p className="text-center text-gray-500 mt-2">
                    Create your account
                </p>

                <br />

                <input
                    onChange={(event) => setEusername(event.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                    type="text"
                    placeholder="Enter the username"
                />

                <br /><br />

                <input
                    onChange={(event) => setEpassword(event.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                    type="password"
                    placeholder="Enter the password"
                />

                <br /><br />

                <input
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                    type="password"
                    placeholder="Confirm the password"
                />

                <br />

                {error && (
                    <p className="text-red-500 text-sm">{error}</p>
                )}

                <br />

                <button
                    onClick={handleClick}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-2 rounded-md transition duration-200"
                >
                    Sign In
                </button>

                <br /><br />

                <h3 className="text-center">
                    Already have an account?
                    <Link className="text-green-600 font-bold ml-1" to="/login">
                        Login
                    </Link>
                </h3>

            </div>

        </div>

    );
}

export default Signup;