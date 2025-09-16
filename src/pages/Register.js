import React, { useState } from 'react'
import apiClient from '../api'
import Container from '../components/Container'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', password:'', role:'SEEKER' })
  const [err, setErr] = useState(null)
  const nav = useNavigate()
  async function submit(e){ e.preventDefault(); setErr(null); try { await apiClient('/auth/register', { method:'POST', body:form }); nav('/login') } catch(err){ setErr(err.message) } }
  return (
    <Container>
      <div className="card" style={{ maxWidth:480 }}>
        <h3>Register</h3>
        {err && <div style={{ color:'red' }}>{err}</div>}
        <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:8 }}>
          <input className="input" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Full name" />
          <input className="input" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" />
          <input className="input" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" />
          <label className="small">Role</label>
          <select className="input" value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option value="SEEKER">Seeker</option>
            <option value="HR">HR</option>
          </select>
          <button className="button">Register</button>
        </form>
      </div>
    </Container>
  )
}
