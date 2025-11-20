import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  UserRound,
  Phone,
  Globe,
  Menu,
  X
} from "lucide-react";
import classNames from "classnames";
import { useAuth } from "../AuthContext";
import type { LoginCredentials } from "../types.d.ts";

const LoginPage: React.FC = () => {
  const { login } = useAuth();

  const [form, setForm] = useState<LoginCredentials>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);  
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate login API call
    setTimeout(() => {
      login("demoToken123", {
        id: 1,
        firstName: "John",
        lastName: "Doe",
        email: form.email,
        role: "Employee",
        leaveBalance: 30,
      });
    }, 1200);
  };

  return (
    <div className="relative min-h-screen text-gray-900 bg-linear-to-br from-slate-100 to-slate-200 overflow-x-hidden">

      {/* 🎯 Animated Cursor */}
      <motion.div
        className="fixed w-6 h-6 rounded-full pointer-events-none bg-blue-500/80 z-9999"
        animate={{ x: cursorPos.x - 12, y: cursorPos.y - 12 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      />

      {/* 🌐 NAVBAR */}
      <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-white/70 shadow-sm z-50">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-wide text-blue-700">ELMS</h1>

          <div className="hidden md:flex gap-8 font-medium">
            <a href="#home" className="hover:text-blue-700">Home</a>
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </div>

          {/* Mobile menu */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-inner px-5 py-4 space-y-3">
            <a href="#home" className="block" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#about" className="block" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#contact" className="block" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* ========================== */}
      {/*        HERO SECTION        */}
      {/* ========================== */}
      <section
        id="home"
        className="pt-32 pb-20 text-center px-4 max-w-4xl mx-auto"
      >
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold text-blue-800 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          Employee Leave Management System
        </motion.h2>

        <p className="text-lg text-gray-700">
          A modern, efficient and user-friendly platform to manage employee leave requests and approvals.
        </p>
      </section>

      {/* ========================== */}
      {/*         ABOUT SECTION      */}
      {/* ========================== */}
      <section id="about" className="py-20 bg-white shadow-inner">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-semibold mb-4">About ELMS</h3>
          <p className="text-gray-700 leading-relaxed text-lg">
            ELMS (Employee Leave Management System) is designed to streamline
            the process of requesting, approving and tracking employee leave.
            It eliminates paperwork and improves communication between
            employees, managers and administrators.  
          </p>
        </div>
      </section>

      {/* ========================== */}
      {/*        CONTACT SECTION     */}
      {/* ========================== */}
      <section id="contact" className="py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <h3 className="text-3xl font-semibold mb-6">Contact Us</h3>

          <div className="space-y-4 text-gray-700 text-lg">
            <p className="flex items-center gap-3"><Mail size={20}/> support@elms.com</p>
            <p className="flex items-center gap-3"><Phone size={20}/> +254 712 345 678</p>
            <p className="flex items-center gap-3"><Globe size={20}/> www.elms.co.ke</p>
          </div>
        </div>
      </section>

      {/* ========================== */}
      {/*         LOGIN FORM         */}
      {/* ========================== */}
      <section className="py-20 bg-linear-to-b from-white to-slate-100">
        <div className="max-w-md mx-auto shadow-xl bg-white rounded-2xl p-8">
          <h3 className="text-2xl font-semibold text-center mb-6">Login</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-500" />
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                placeholder="Email"
                className="w-full pl-10 pr-3 py-3 rounded-lg border"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-500" />
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                placeholder="Password"
                className="w-full pl-10 pr-3 py-3 rounded-lg border"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={classNames(
                "w-full py-3 rounded-lg text-white font-semibold transition",
                loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-800"
              )}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </section>

      {/* 🇰🇪 PROUDLY KENYAN BANNER */}
      <footer className="py-6 bg-green-700 text-center text-white font-semibold text-lg">
        🇰🇪 Proudly Kenyan — ELMS
      </footer>
    </div>
  );
};

export default LoginPage;
