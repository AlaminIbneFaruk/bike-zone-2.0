import React, { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router";
import SectionTitle from "../components/SectionTitle";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Simulated credentials (you can replace with backend API check)
  const validUser = {
    email: "admin@bikezone.com",
    password: "123456",
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === validUser.email && password === validUser.password) {
      // Save user info in localStorage
      localStorage.setItem("user", JSON.stringify({ email }));

      Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: "Redirecting to dashboard...",
        timer: 1800,
        showConfirmButton: false,
      });

      setTimeout(() => navigate("/dashboard"), 1800);
    } else {
      Swal.fire({
        icon: "error",
        title: "Invalid Credentials",
        text: "Please check your email or password.",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center my-12">
      <div className="card min-w-96 max-w-lg card-border backdrop-blur-lg shadow-2xl animate-fadeIn">
        <div className="card-body">
          <SectionTitle title={"WELCOME"} />

          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="label text-white">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60"
                required
              />
            </div>

            <div>
              <label className="label text-white">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input input-bordered w-full bg-white/20 text-white placeholder-white/60"
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm text-white">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="checkbox checkbox-xs" />
                Remember me
              </label>
              <a href="#" className="hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="btn w-full bg-cyan-500 hover:bg-cyan-400 border-none text-white font-bold"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
