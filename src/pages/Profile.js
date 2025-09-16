// src/pages/Profile.js
import React, { useEffect, useState } from "react";
import Api from "../api";
import { useAuth } from "../hooks/useAuth";
 
export default function Profile() {
  const { auth } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
 
  // profile image upload state
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState(null);
 
  // password change state
  const [oldPw, setOldPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [changing, setChanging] = useState(false);
  const [changeMsg, setChangeMsg] = useState(null);
 
  useEffect(() => {
    fetchProfile();
  }, []);
 
  async function fetchProfile() {
    setLoading(true);
    try {
      const data = await Api.api("/users/me");
      setProfile(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }
 
  async function uploadImage(e) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setUploadMsg(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      await Api.api("/users/profile-image", {
        method: "PUT",
        body: fd,
      });
      setUploadMsg("Profile image uploaded successfully.");
    } catch (err) {
      console.error(err);
      setUploadMsg("Upload failed: " + (err.message || ""));
    } finally {
      setUploading(false);
    }
  }
 
  async function changePassword(e) {
    e.preventDefault();
    if (!oldPw || !newPw) {
      setChangeMsg("Please enter both old and new password.");
      return;
    }
    setChanging(true);
    setChangeMsg(null);
    try {
      await Api.api("/auth/change-password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ oldPassword: oldPw, newPassword: newPw }),
      });
      setChangeMsg("Password changed successfully.");
      setOldPw("");
      setNewPw("");
    } catch (err) {
      console.error(err);
      setChangeMsg("Failed to change password: " + (err.message || ""));
    } finally {
      setChanging(false);
    }
  }
 
  function profileImageUrl() {
    const base = process.env.REACT_APP_API_URL || "http://localhost:8080/api/v1";
    return `${base}/users/me/profile-image`;
  }
 
  return (
    <div className="container page-profile">
      <h2>Profile</h2>
 
      {loading && <div className="muted">Loading profile...</div>}
      {profile && (
        <>
          <div style={{ marginBottom: "1rem" }}>
            <div><strong>Name:</strong> {profile.name}</div>
            <div><strong>Email:</strong> {profile.email}</div>
            <div><strong>Role:</strong> {profile.role}</div>
          </div>
 
          <section style={{ marginBottom: "2rem" }}>
            <h3>Profile Image</h3>
            <div style={{ marginBottom: "0.5rem" }}>
              <img
                src={profileImageUrl() + "?t=" + Date.now()} // add ?t=... to avoid caching
                alt="Profile"
                style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover" }}
                onError={(e) => (e.target.style.display = "none")}
              />
            </div>
            <form onSubmit={uploadImage}>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
              <button className="btn" type="submit" disabled={uploading}>
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </form>
            {uploadMsg && <div className="muted">{uploadMsg}</div>}
          </section>
 
          <section>
            <h3>Change Password</h3>
            <form onSubmit={changePassword}>
              <div style={{ marginBottom: "0.5rem" }}>
                <label>Old Password</label><br />
                <input
                  type="password"
                  value={oldPw}
                  onChange={(e) => setOldPw(e.target.value)}
                  className="input"
                />
              </div>
              <div style={{ marginBottom: "0.5rem" }}>
                <label>New Password</label><br />
                <input
                  type="password"
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  className="input"
                />
              </div>
              <button className="btn" type="submit" disabled={changing}>
                {changing ? "Changing..." : "Change Password"}
              </button>
            </form>
            {changeMsg && <div className="muted">{changeMsg}</div>}
          </section>
        </>
      )}
    </div>
  );
}