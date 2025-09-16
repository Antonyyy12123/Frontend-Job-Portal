import React, { createContext, useContext, useState } from 'react'

const AuthCtx = createContext(null)
export function AuthProvider({ children }){
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('auth')) } catch(e){ return null } })
  function save(auth){ setUser(auth); if(auth) localStorage.setItem('auth', JSON.stringify(auth)); else localStorage.removeItem('auth') }
  function logout(){ save(null) }
  return <AuthCtx.Provider value={{ user, save, logout }}>{children}</AuthCtx.Provider>
}
export function useAuth(){ return useContext(AuthCtx) }
