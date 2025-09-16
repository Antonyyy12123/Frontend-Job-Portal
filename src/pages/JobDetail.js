// src/pages/JobDetail.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api"; // default export
import { useAuth } from "../hooks/useAuth"; // your hook - should return { auth, setAuth } / token stored separately
 
export default function JobDetail() {
  const { id } = useParams();
  const { auth } = useAuth(); // expects { role, userId, ... } or null
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
 
  // apply form state
  const [resumeFile, setResumeFile] = useState(null);
  const [applying, setApplying] = useState(false);
  const [applyMsg, setApplyMsg] = useState(null);
 
  useEffect(() => {
    fetchJob();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
 
  async function fetchJob() {
    setLoading(true);
    setError(null);
    try {
      // backend route: GET /jobs  (returns array) - find by id
      const data = await api("/jobs");
      const list = Array.isArray(data) ? data : [];
      const found = list.find((j) => String(j.id) === String(id));
      if (!found) {
        setError("Job not found");
      } else {
        setJob(found);
      }
    } catch (err) {
      console.error(err);
      setError(err.body || err.message || "Failed to load job");
    } finally {
      setLoading(false);
    }
  }
 
  function onFileChange(e) {
    setResumeFile(e.target.files && e.target.files[0] ? e.target.files[0] : null);
    setApplyMsg(null);
  }
 
  async function submitApply(e) {
    e.preventDefault();
    setApplyMsg(null);
 
    // require seeker role
    if (!auth || auth.role !== "SEEKER") {
      setApplyMsg("Only job seekers may apply.");
      return;
    }
 
    setApplying(true);
    try {
      const fd = new FormData();
      if (resumeFile) fd.append("resume", resumeFile);
 
      // endpoint: POST /jobs/{jobId}/apply
      await api(`/jobs/${id}/apply`, { method: "POST", body: fd });
 
      setApplyMsg("Applied successfully");
      // optionally navigate user to /applications/my
    } catch (err) {
      console.error(err);
      const errText = err.body?.message || err.body || err.message || "Failed to apply";
      setApplyMsg(errText);
    } finally {
      setApplying(false);
    }
  }
 
  return (
    <div className="container page-jobdetail">
      <div style={{ marginBottom: "1rem" }}>
        <Link to="/jobs" className="muted">← Back to Jobs</Link>
      </div>
 
      {loading && <div className="muted">Loading job...</div>}
      {error && <div className="error">{error}</div>}
 
      {job && (
        <>
          <div style={{ marginBottom: "1rem" }}>
            <h2><Link to={`/jobs/${job.id}`}>{job.title}</Link></h2>
            <div className="muted">{job.company || "Unknown Company"}</div>
          </div>
 
          <section className="job-full">
            <h3>Job description</h3>
            <div style={{ whiteSpace: "pre-wrap", marginBottom: "1rem" }}>{job.description}</div>
 
            <div style={{ marginBottom: "1rem" }}>
              <strong>Location:</strong> {job.location || "-"}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Company:</strong> {job.company || "-"}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Salary:</strong> {job.salary || "-"}
            </div>
 
            <div style={{ marginBottom: "1rem" }}>
              <strong>Requirements:</strong>
              {job.requirements && job.requirements.length ? (
                <ul>
                  {job.requirements.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              ) : <div className="muted">No specific requirements listed.</div>}
            </div>
          </section>
 
          {/* Seeker quick apply form */}
          {auth && auth.role === "SEEKER" && (
            <section className="apply-section" style={{ marginTop: "1.5rem" }}>
              <h3>Apply for this job</h3>
              <form onSubmit={submitApply}>
                <div style={{ marginBottom: "0.5rem" }}>
                  <label className="muted">Resume (PDF)</label><br />
                  <input type="file" accept="application/pdf" onChange={onFileChange} />
                </div>
 
                {applyMsg && <div className="muted" style={{ marginBottom: "0.5rem" }}>{applyMsg}</div>}
 
                <button className="btn" type="submit" disabled={applying}>
                  {applying ? "Applying..." : "Apply"}
                </button>
              </form>
            </section>
          )}
 
          {/* HR/Admin: show applications for this job (if you implemented) */}
          {auth && (auth.role === "HR" || auth.role === "ADMIN") && (
            <section className="apps-section" style={{ marginTop: "2rem" }}>
              <h3>Applications</h3>
              {/* This area expects your fetchApplications() and rendering */}
              <div className="muted">Applications list (HR/admin view) would appear here.</div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
 