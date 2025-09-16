import React, { useState } from "react";
import Api from "../api";
 
export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
 
  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("Sending reset link...");
    try {
      const resp = await api("/auth/forgot-password", {
  method: "POST",
  body: { email },
});

      setMessage(resp.message || "If an account exists, a reset link was sent.");
    } catch (err) {
      console.error(err);
      setMessage("Failed to send reset link");
    }
  }
 
  return (
    <div className="container page-forgot">
      <h2>Forgot Password</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button className="btn" type="submit">Send Reset Link</button>
      </form>
      {message && <div style={{ marginTop: "1rem" }}>{message}</div>}
    </div>
  );
}