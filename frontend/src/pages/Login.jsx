import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiClient } from "../utils/api";
import logo from "../assets/image_a9e5cd.jpg";

export default function Login() {
  const navigate = useNavigate();

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const login = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await apiClient.login(form.email, form.password);

      if (!data.token) {
        throw new Error("Login failed");
      }

      // Save token and user
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user || {}));

      // Redirect by role
      const role = data.user?.role;

      if (role === "admin") {
        navigate("/admin");
      } else if (role === "manager") {
        navigate("/admin/parties");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-black/60 backdrop-blur-xl border border-gold/20 rounded-3xl p-10 shadow-[0_0_40px_rgba(212,175,55,0.15)]">
        <img
          src={logo}
          alt="Happy Garden Logo"
          className="w-24 h-24 rounded-full mx-auto border border-gold/40 shadow-[0_0_25px_rgba(212,175,55,0.4)]"
        />

        <h1 className="text-center text-3xl text-gold font-serif mt-6 tracking-widest">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mt-2 mb-8">
          Login to Happy Garden
        </p>

        {error && (
          <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-center text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={login} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition"
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value,
              })
            }
            className="w-full bg-black/40 border border-gray-700 rounded-full px-6 py-3 text-white outline-none focus:border-gold transition"
          />

          <button
            type="submit"
            className="w-full bg-gold text-black rounded-full py-3 uppercase tracking-widest font-semibold hover:bg-yellow-400 transition shadow-[0_0_20px_rgba(212,175,55,0.4)]"
          >
            Login
          </button>
        </form>

        <div className="mt-4 text-center">
          <Link
            to="/forgot-password"
            className="text-gray-400 hover:text-gold text-sm transition"
          >
            Forgot Password?
          </Link>
        </div>

        <div className="mt-6 text-center text-gray-400">
          <p>
            Don't have an account?
            <Link
              to="/signup"
              className="text-gold ml-2 hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}