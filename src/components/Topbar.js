import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Topbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()
  return (
    <header className="header">
      <div style={{ display:'flex', alignItems:'center', gap:20 }}>
        <Link to="/" className="link" style={{ fontWeight:700, fontSize:18 }}>JobPortal</Link>
        <Link to="/jobs" className="small link">Jobs</Link>
        {user?.role === 'HR' && <Link to="/hr" className="small link">HR</Link>}
        {user?.role === 'ADMIN' && <Link to="/admin" className="small link">Admin</Link>}
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>
        {user ? (
          <>
            <div className="small">{user.email} <span className="small">({user.role})</span></div>
            <button className="button" onClick={()=>{ logout(); nav('/login') }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="button link" style={{ padding:'6px 10px', color:'#fff', textDecoration:'none' }}>Login</Link>
            <Link to="/register" className="small link">Register</Link>
          </>
        )}
      </div>
    </header>
  )
}
