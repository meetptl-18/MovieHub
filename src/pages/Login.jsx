import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handlesubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    const res = await fetch("http://localhost/movie-api/login.php", {
      method: "POST",
      body: formData,
    });

    const data = await res.text();
    alert(data);

    if (data === "Login Successful") {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-800">
      <form
        onSubmit={handlesubmit}
        className="w-[320px] p-6 bg-slate-900 rounded-xl shadow-lg flex flex-col gap-4"
      >
        <h1 className="text-white text-2xl text-center font-bold">Login</h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 rounded-lg bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500"
          maxLength={8}
          minLength={8}
          required
        />

        <button
          type="submit"
          className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold"
        >
          Login
        </button>

        <p className="text-sm text-gray-300 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-400 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
