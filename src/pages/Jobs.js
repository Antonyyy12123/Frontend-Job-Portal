import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import Container from "../components/Container";
import { useAuth } from "../hooks/useAuth";
 
export default function Jobs() {
  const { auth } = useAuth();
  const navigate = useNavigate();
 
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [q, setQ] = useState("");
 
  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
 
  async function fetchJobs() {
    setLoading(true);
    setError(null);
    try {
      const data = await api("/jobs");
      setJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError(err.message || "API error");
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }
 
  // extract userId from auth
  function currentUserId() {
    if (!auth) return null;
    return auth.id || auth.userId || (auth.user && auth.user.id) || null;
  }
 
  function jobBelongsToHr(job, hrId) {
    if (!hrId) return false;
    const candidates = [
      job.postedById,
      job.hrId,
      job.ownerId,
      job.createdBy,
      job.createdById,
      job.posterId,
    ];
    return candidates.some((val) => val && String(val) === String(hrId));
  }
 
  // filter jobs based on role
  const filtered = jobs.filter((job) => {
    if (auth && auth.role === "HR") {
      const hrId = currentUserId();
      if (!jobBelongsToHr(job, hrId)) return false;
    }
    if (!q) return true;
    const t = q.toLowerCase();
    return (
      (job.title && job.title.toLowerCase().includes(t)) ||
      (job.location && job.location.toLowerCase().includes(t)) ||
      (job.company && job.company.toLowerCase().includes(t))
    );
  });
 
  return (
    <Container>
      <div className="container" style={{ maxWidth: 900 }}>
        <h2>Jobs</h2>
 
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search jobs, location or skill"
            style={{ flex: 1, padding: "8px 10px" }}
          />
          <button className="btn" onClick={fetchJobs}>Refresh</button>
        </div>
 
        {loading && <div className="muted">Loading jobs...</div>}
        {error && <div className="error">Error: {error}</div>}
        {!loading && !error && filtered.length === 0 && (
          <div className="muted">
            {auth && auth.role === "HR" ? "No jobs found for you." : "No jobs found."}
          </div>
        )}
 
        <div style={{ marginTop: 12 }}>
          {filtered.map((job) => (
            <div
              key={job.id}
              style={{
                border: "1px solid #eee",
                borderRadius: 6,
                padding: "12px 14px",
                marginBottom: 12,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <Link
                  to={`/jobs/${job.id}`}
                  style={{ fontSize: 16, fontWeight: 600 }}
                >
                  {job.title}
                </Link>
                <div className="muted">{job.company || "Unknown Company"}</div>
                <div className="muted">{job.location || "-"}</div>
              </div>
 
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>
                  {job.salary ? `₹ ${job.salary}` : "-"}
                </div>
 
                {/* Always allow viewing details */}
                <Link
                  to={`/jobs/${job.id}`}
                  className="btn btn-sm"
                  style={{ marginRight: 8 }}
                >
                  View
                </Link>
 
                {/* Only seekers see Quick Apply */}
                {auth && auth.role === "SEEKER" && (
                  <button
                    className="btn btn-sm"
                    onClick={() =>
                      navigate(`/jobs/${job.id}`, { state: { openApply: true } })
                    }
                  >
                    Quick Apply
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}