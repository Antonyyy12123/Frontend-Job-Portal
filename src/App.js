import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Topbar from './components/Topbar'
import { AuthProvider } from './hooks/useAuth'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Login from './pages/Login'
import Register from './pages/Register'
import HR from './pages/HR'
import Admin from './pages/Admin'
import Profile from './pages/Profile'
import RequireAuth from './components/RequireAuth'
import MyApplications from './pages/MyApplications'
import ApplicationsForJob from './pages/ApplicationsForJob'

export default function App(){
  return (
    <AuthProvider>
      <div>
        <Topbar />
        <main>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/jobs" element={<Jobs/>} />
            <Route path="/jobs/:id" element={<JobDetail/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/profile" element={<RequireAuth><Profile/></RequireAuth>} />
            <Route path="/hr" element={<RequireAuth roles={["HR"]}><HR/></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth roles={["ADMIN"]}><Admin/></RequireAuth>} />
            <Route path="/applications/my" element={<RequireAuth roles={["SEEKER"]}><MyApplications/></RequireAuth>} />
            <Route
  path="/jobs/:id/applications"
  element={
    <RequireAuth roles={["HR", "ADMIN"]}>
      <ApplicationsForJob />
    </RequireAuth>
  }
/>
          </Routes>
        </main>
      </div>
    </AuthProvider>
  )
}
