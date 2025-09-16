import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Api from "../api";
 
export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");
 
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState(null);
 
  async function handleSubmit(e) {
    e.preventDefault();
    if (!token) {
      setMessage("Invalid or missing token");
      return;
    }
    setMessage("Resetting password...");
    try {
     const resp = await api("/auth/reset-password", {
  method: "POST",
  body: { token, newPassword },
});

      setMessage(resp.message || "Password reset successful!");
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      console.error(err);
      setMessage("Failed to reset password");
    }
  }
 
  return (
    <div className="container page-reset">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button className="btn" type="submit">Reset Password</button>
      </form>
      {message && <div style={{ marginTop: "1rem" }}>{message}</div>}
    </div>
  );
}