"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function LoginClient() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please enter email and password");
      return;
    }

    /* 🔹 DUMMY LOGIN (UI DEMO) */
    const dummyUser = {
      id: 1,
      name: "Demo User",
      email: form.email,
    };

    login(dummyUser);

    /* Redirect after login */
    router.push("/checkout");
  };

  return (
    <section className="section">
      <div className="container auth-container">
        <h1>Login</h1>

        <p className="auth-subtitle">
          Login to continue shopping
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <p className="auth-error">{error}</p>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />

          <button type="submit" className="btn">
            Login
          </button>
        </form>

        <p className="auth-footer">
          Don’t have an account?{" "}
          <Link href="/register">Register</Link>
        </p>

        {/* DEMO INFO */}
        <p
          style={{
            marginTop: "14px",
            fontSize: "13px",
            color: "#64748b",
            textAlign: "center",
          }}
        >
          Demo login: <strong>demo@store.com</strong> / <strong>123456</strong>
        </p>
      </div>
    </section>
  );
}
