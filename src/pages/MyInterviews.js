// src/pages/MyInterviews.js
import React, { useEffect, useState } from "react";
import Api from "../api";
 
export default function MyInterviews() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  useEffect(() => {
    fetchInterviews();
  }, []);
 
  async function fetchInterviews() {
    setLoading(true);
    setError(null);
    try {
      const data = await Api.api("/interviews/my");
      setInterviews(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to load interviews");
    } finally {
      setLoading(false);
    }
  }
 
  return (
    <div className="container page-interviews">
      <h2>My Interviews</h2>
 
      {loading && <div className="muted">Loading interviews...</div>}
      {error && <div className="error">{error}</div>}
 
      {!loading && interviews.length === 0 && (
        <div className="muted">No interviews scheduled yet.</div>
      )}
 
      {!loading && interviews.length > 0 && (
        <div className="interviews-list">
          {interviews.map((i) => (
            <div
              key={i.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "6px",
                padding: "0.8rem",
                marginBottom: "0.8rem",
              }}
            >
              <div>
                <strong>{i.jobTitle || "Job"}</strong>
              </div>
              <div className="muted">
                Date: {new Date(i.dateTime).toLocaleString()}
              </div>
              <div className="muted">Status: {i.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
 