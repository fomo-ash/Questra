import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/login", form);
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f0e] text-[#e6fff3] px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-[#111816] border border-[#1f2e2a] rounded-xl p-6 shadow-lg"
      >
        <h2 className="text-3xl font-bold text-[#00ED64] mb-6 text-center">
          Welcome Back
        </h2>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="input mb-4"
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="input mb-4"
        />

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className={`btn-primary w-full ${
            loading ? "opacity-60 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center mt-4 text-[#9FBFB3]">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-[#00ED64] hover:underline"
          >
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}
