import React, { useEffect, useState } from 'react'
import apiClient from '../api'
import Container from '../components/Container'
import JobCard from '../components/JobCard'
import { useAuth } from '../hooks/useAuth'

export default function HR(){
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState({ title:'', description:'', location:'', salary:'' })
  const { user } = useAuth()
  useEffect(()=>{ load() }, [])
  async function load(){ try { const res = await apiClient.api('/jobs/my'); setJobs(res) } catch(e){ console.error(e) } }
  async function create(e){ e.preventDefault(); try { await apiClient.api('/jobs', { method:'POST', body:{ ...form, salary: form.salary ? Number(form.salary) : null } }); setForm({ title:'', description:'', location:'', salary:''}); load(); } catch(err){ alert(err.message) } }
  if (user?.role !== 'HR') return <Container><div style={{ color:'red' }}>Only HRs can access this page</div></Container>
  return (
    <Container>
      <div style={{ display:'flex', gap:16 }}>
        <div style={{ flex:1 }}>
          <div className="card">
            <h3>Create Job</h3>
            <form onSubmit={create} style={{ display:'flex', flexDirection:'column', gap:8 }}>
              <input className="input" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" />
              <textarea className="input" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" />
              <input className="input" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} placeholder="Location" />
              <input className="input" value={form.salary} onChange={e=>setForm({...form, salary:e.target.value})} placeholder="Salary" />
              <button className="button">Create</button>
            </form>
          </div>
        </div>
        <div style={{ flex:1 }}>
          <h3>My Jobs</h3>
          {jobs.map(j=> <JobCard key={j.id} job={j} />)}
        </div>
      </div>
    </Container>
  )
}
