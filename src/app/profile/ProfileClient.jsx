"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";

export default function ProfileClient() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  /* 🔐 AUTH GUARD */
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (!user) {
    return null;
  }

  return (
    <section className="section">
      <div className="container auth-container">
        <h1>My Account</h1>

        <p className="auth-subtitle">
          Manage your profile and orders
        </p>

        {/* PROFILE INFO */}
        <div
          style={{
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            padding: "16px",
            marginBottom: "20px",
            background: "#fff",
          }}
        >
          <p>
            <strong>Name:</strong> {user.name}
          </p>
          <p style={{ marginTop: "6px" }}>
            <strong>Email:</strong> {user.email}
          </p>
        </div>

        {/* ACTIONS */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <Link href="/orders" className="btn">
            View My Orders
          </Link>

          <button
            className="btn-outline"
            onClick={() => {
              logout();
              router.push("/");
            }}
          >
            Logout
          </button>
        </div>
      </div>
    </section>
  );
}
