// src/pages/Login.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../hooks/useAuth";
import Container from "../components/Container";
 
export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState(null);
  const { save } = useAuth();    // use the hook's save function
  const navigate = useNavigate();
 
  async function submit(e) {
    e.preventDefault();
    setErr(null);
 
    try {
      const res = await api("/auth/login", {
        method: "POST",
        body: {
          email: form.email,
          password: form.password,
        },
      });
 
      if (res && res.token) {
        // persist token + user
        localStorage.setItem("token", res.token);
        localStorage.setItem("user", JSON.stringify({ email: res.email, role: res.role }));
 
        // use the hook's save to update context (matches previous codebase)
        // many templates expect save({ token, user })
        save && save({ token: res.token, user: { email: res.email, role: res.role }});
 
        // route by role
        if (res.role === "ADMIN") navigate("/admin");
        else if (res.role === "HR") navigate("/hr");
        else navigate("/");
      } else {
        setErr("Login failed: unexpected response");
      }
    } catch (error) {
      console.error("Login error:", error);
      const message =
        (error.body && (error.body.message || JSON.stringify(error.body))) ||
        error.message ||
        "Login failed";
      setErr(message);
    }
  }
 
  return (
    <Container>
      <div className="card" style={{ maxWidth: 480 }}>
        <h3>Login</h3>
 
        {err && <div style={{ color: "red", marginBottom: 8 }}>{err}</div>}
 
        <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <input
            className="input"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
 
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />
 
          <button className="button" type="submit">Login</button>
        </form>
 
        <p style={{ marginTop: "8px" }}>
          <Link to="/forgot-password">Forgot password?</Link>
        </p>
      </div>
    </Container>
  );
}