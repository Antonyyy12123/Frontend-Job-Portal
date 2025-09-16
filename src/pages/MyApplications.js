// src/pages/MyApplications.js
import React, { useEffect, useState } from "react";
import Api from "../api";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
 
export default function MyApplications() {
  const { auth } = useAuth();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchMyApplications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
 
  async function fetchMyApplications() {
    setLoading(true);
    setError(null);
    try {
      const data = await Api.api("/applications/my");
      setApps(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load applications");
    } finally {
      setLoading(false);
    }
  }
 
  // Build resume download URL for each application
  function resumeUrl(appId) {
    const base = process.env.REACT_APP_API_URL || "http://localhost:8080/api/v1";
    return `${base}/applications/${appId}/resume`;
  }
 
  return (
    <div className="container page-applications">
      <h2>My Applications</h2>
 
      {loading && <div className="muted">Loading applications...</div>}
      {error && <div className="error">{error}</div>}
 
      {!loading && apps.length === 0 && (
        <div className="muted">You have not applied to any jobs yet.</div>
      )}
 
      {!loading && apps.length > 0 && (
        <div className="apps-list">
          {apps.map((a) => (
            <div
              key={a.id}
              className="app-card"
              style={{
                border: "1px solid #ddd",
                borderRadius: "6px",
                padding: "0.8rem",
                marginBottom: "0.8rem",
              }}
            >
              <div>
                <strong>{a.jobTitle || "Job"}</strong>{" "}
                <span className="muted">
                  (applied {new Date(a.appliedAt).toLocaleString()})
                </span>
              </div>
              <div className="muted">Status: {a.status}</div>
 
              <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
                {a.resumePath && (
                  <a
                    className="btn btn-sm"
                    href={resumeUrl(a.id)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Download Resume
                  </a>
                )}
                <Link className="btn btn-sm" to={`/jobs/${a.jobId}`}>
                  View Job
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}