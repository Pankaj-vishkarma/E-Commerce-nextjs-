"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function RegisterClient() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

    if (
      !form.name ||
      !form.email ||
      !form.password ||
      !form.confirmPassword
    ) {
      setError("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    /* 🔹 UI DEMO REGISTER (backend later) */
    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
    };

    /* Auto-login after register */
    login(newUser);

    /* Redirect to checkout */
    router.push("/checkout");
  };

  return (
    <section className="section">
      <div className="container auth-container">
        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Register to continue shopping
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && (
            <p className="auth-error">{error}</p>
          )}

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
          />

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

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit" className="btn">
            Register
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link href="/login">Login</Link>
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
          Demo register & login supported (no real backend yet)
        </p>
      </div>
    </section>
  );
}
