/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'
import { storage } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children, users }) {
  const [user, setUser] = useState(() => storage.get('session', null))

  const login = (email, password) => {
    const found = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password)
    if (!found) return { ok:false, message:'The email or password is incorrect.' }
    storage.set('session', found)
    setUser(found)
    return { ok:true, user:found }
  }

  const register = (details) => {
    const next = { ...details, id:`u-${Date.now()}`, role:'farmer', password:details.password, avatar:'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160', joined:new Date().toISOString().slice(0,10) }
    storage.set('session', next)
    setUser(next)
    return next
  }

  const logout = () => {
    storage.remove('session')
    setUser(null)
  }

  const updateUser = (updates) => {
    const next = { ...user, ...updates }
    storage.set('session', next)
    setUser(next)
  }

  return <AuthContext.Provider value={{ user, login, register, logout, updateUser }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
