// src/components/JobCard.js
import React from "react";
import { Link } from "react-router-dom";
import "./JobCard.css"; // optional local CSS — see the App.css snippet below
 
export default function JobCard({ job }) {
  if (!job) return null;
 
  const company = job.company || "Unknown Company";
  const salary = job.salary ? (typeof job.salary === "object" ? job.salary : job.salary) : null;
 
  return (
    <article className="job-card">
      <div className="job-card-left">
        <h3 className="job-title">
          <Link to={`/jobs/${job.id}`} className="job-link">{job.title}</Link>
        </h3>
        <div className="job-company">{company}</div>
        <div className="job-location">{job.location}</div>
      </div>
      <div className="job-card-right">
        <div className="job-salary">{salary ? `₹ ${salary}` : ""}</div>
        <Link to={`/jobs/${job.id}`} className="btn btn-sm">View</Link>
      </div>
    </article>
  );
}
 