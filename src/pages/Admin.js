// src/pages/Admin.js
import React, { useEffect, useState } from "react";
import api from "../api";
 
export default function Admin() {
  const [pendingHRs, setPendingHRs] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingHR, setLoadingHR] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchPendingHRs();
    fetchUsers();
  }, []);
 
  async function fetchPendingHRs() {
    setLoadingHR(true);
    setError(null);
    try {
      const data = await api("/admin/hr/pending");
      setPendingHRs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load pending HRs");
    } finally {
      setLoadingHR(false);
    }
  }
 
  async function fetchUsers() {
    setLoadingUsers(true);
    setError(null);
    try {
      const data = await api("/admin/users");
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("Failed to load users");
    } finally {
      setLoadingUsers(false);
    }
  }
 
  async function approveHR(id) {
    try {
      await api(`/admin/hr/${id}/approve`, { method: "PUT" });
      fetchPendingHRs();
    } catch (err) {
      alert("Failed to approve HR");
    }
  }
 
  async function rejectHR(id) {
    try {
      await api(`/admin/hr/${id}/reject`, { method: "PUT" });
      fetchPendingHRs();
    } catch (err) {
      alert("Failed to reject HR");
    }
  }
 
  async function deleteUser(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api(`/admin/users/${id}`, { method: "DELETE" });
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  }
 
  return (
    <div className="container page-admin">
      <h2>Admin Panel</h2>
 
      {error && <div className="error">{error}</div>}
 
      <section style={{ marginBottom: "2rem" }}>
        <h3>Pending HR Approvals</h3>
        {loadingHR && <div className="muted">Loading...</div>}
        {pendingHRs.length === 0 && !loadingHR && (
          <div className="muted">No pending HR approvals.</div>
        )}
        {pendingHRs.map((hr) => (
          <div
            key={hr.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "6px",
              padding: "0.8rem",
              marginBottom: "0.8rem",
            }}
          >
            <div>
              <strong>{hr.name}</strong> ({hr.email})
            </div>
            <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
              <button className="btn btn-sm" onClick={() => approveHR(hr.id)}>
                Approve
              </button>
              <button className="btn btn-sm" onClick={() => rejectHR(hr.id)}>
                Reject
              </button>
            </div>
          </div>
        ))}
      </section>
 
      <section>
        <h3>All Users</h3>
        {loadingUsers && <div className="muted">Loading users...</div>}
        {users.length === 0 && !loadingUsers && (
          <div className="muted">No users found.</div>
        )}
        {users.map((u) => (
          <div
            key={u.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "6px",
              padding: "0.8rem",
              marginBottom: "0.8rem",
            }}
          >
            <div>
              <strong>{u.name}</strong> ({u.email}) - {u.role}
            </div>
            <button
              className="btn btn-sm"
              onClick={() => deleteUser(u.id)}
              style={{ marginTop: "0.5rem" }}
            >
              Delete
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}
 