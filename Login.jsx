import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login({ users, setCurrentUser }) { // receive users and setCurrentUser as props
  const navigate = useNavigate();

  const [eUsername, setEusername] = useState("");
  const [ePassword, setEpassword] = useState("");
  const [rUser, setRuser] = useState(true);

  const handleClick = () => {
    // Find the user object that matches credentials
    const userFound = users.find(
      (item) => item.username === eUsername && item.password === ePassword
    );

    if (userFound) {
      console.log("Login successful");

      // Set the current logged-in username in App state
      setCurrentUser(userFound.username);

      // Navigate to Header
      navigate("/header");
    } else {
      console.log("Login failed");
      setRuser(false);
    }
  };

  return (
    <div className="bg-green-100 my-20 mx-auto rounded-lg p-10 w-[350px]">

      <h1 className="text-3xl font-bold">Welcome buddy</h1>
      <br />

      {rUser ? (
        <p className="text-gray-600 font-medium">
          I will help manage activities
        </p>
      ) : (
        <p className="text-red-500">
          Please signup before login
        </p>
      )}

      <br />

      <input
        value={eUsername}
        onChange={(e) => setEusername(e.target.value)}
        className="w-full p-2 border border-black rounded"
        type="text"
        placeholder="Username"
      />

      <br /><br />

      <input
        value={ePassword}
        onChange={(e) => setEpassword(e.target.value)}
        className="w-full p-2 border border-black rounded"
        type="password"
        placeholder="Password"
      />

      <br /><br />

      <button
        onClick={handleClick}
        className="bg-green-400 text-white px-8 py-1 rounded-lg"
      >
        Login
      </button>

      <br /><br />

      <h3>
        Don't have an account?
        <Link to="/signup" className="text-green-500 font-bold ml-1">
          Signup
        </Link>
      </h3>

    </div>
  );
}

export default Login;