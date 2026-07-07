/**
 * AuthContext – manages user login state across the app
 * Stores JWT token and user info in localStorage
 */
import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // On app load, check if user was previously logged in
  useEffect(() => {
    const savedUser = localStorage.getItem('elvora_user')
    const token = localStorage.getItem('elvora_token')
    if (savedUser && token) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  // Register a new user
  const register = async (name, email, password) => {
    const { data } = await authAPI.register({ name, email, password })
    localStorage.setItem('elvora_token', data.token)
    localStorage.setItem('elvora_user', JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  // Login existing user
  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password })
    localStorage.setItem('elvora_token', data.token)
    localStorage.setItem('elvora_user', JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  // Logout – clear stored data
  const logout = () => {
    localStorage.removeItem('elvora_token')
    localStorage.removeItem('elvora_user')
    setUser(null)
  }

  // Update user profile
  const updateProfile = async (profileData) => {
    const { data } = await authAPI.updateProfile(profileData)
    localStorage.setItem('elvora_user', JSON.stringify(data.user))
    setUser(data.user)
    return data
  }

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateProfile, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth anywhere in the app
export const useAuth = () => useContext(AuthContext)
