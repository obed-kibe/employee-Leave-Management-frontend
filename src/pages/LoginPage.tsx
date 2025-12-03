//src/pages/LoginPage.tsx

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../api/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import AnimatedCursor from "../components/AnimatedCursor";
import Footer from "../components/Footer";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(email, password);
      const { token, user } = res.data;
      login(token, user);

      if (user.role === "Admin") navigate("/admin");
else navigate("/employee");
    } catch (err: any) {
      setError("Invalid email or password");
    }

    setLoading(false);
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      <AnimatedCursor />
      <Navbar />

      {/* Home Section */}
      <section id="home" className="pt-24 pb-20 flex flex-col items-center px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to the Employee Leave System
        </h1>
        <p className="text-gray-600 max-w-xl text-center">
          A simple and efficient system for managing employee leave requests.
        </p>

        {/* Login Form */}
        <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md mt-10">
          <h2 className="text-xl font-semibold text-center mb-4 text-gray-800">
            Login to Continue
          </h2>

          {error && (
            <div className="mb-4 bg-red-100 text-red-700 p-2 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                className="w-full p-2 mt-1 border rounded focus:ring focus:ring-blue-200"
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password with FontAwesome Toggle */}
            <div className="relative">
              <label className="text-sm text-gray-600">Password</label>

              <input
                type={showPassword ? "text" : "password"}
                className="w-full p-2 mt-1 border rounded focus:ring focus:ring-blue-200 pr-10"
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {/* Eye Icon Toggle */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-[42px] text-gray-500 hover:text-gray-700"
              >
                <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
              </button>
            </div>

            <button
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white text-center px-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">About</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our system helps manage leave applications, approvals, and employee history
          in a simple, efficient, and user-friendly interface.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 text-center px-6 bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">Contact Us</h2>
        <p className="text-gray-600">Email: support@leavesystem.com</p>
        <p className="text-gray-600 mt-2">Phone: +254 712 345 678</p>
      </section>

      <Footer />
    </div>
  );
};

export default LoginPage;
