import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/auth/register", form);

      if (!res.data || !res.data.token) {
        throw new Error("Token not received from server");
      }

      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Registration failed";

      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0f0e] text-[#e6fff3] px-4">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md bg-[#111816] border border-[#1f2e2a] rounded-xl p-6 shadow-lg"
      >
        <h2 className="text-3xl font-bold text-[#00ED64] mb-6 text-center">
          Create Account
        </h2>

        {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="input mb-4"
        />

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
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-sm text-center mt-4 text-[#9FBFB3]">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#00ED64] hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
