import React, { createContext, useState, useContext, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('amazon_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const signup = (email, password, name) => {
    const newUser = { email, name, id: Date.now().toString() }
    localStorage.setItem('amazon_user', JSON.stringify(newUser))
    setUser(newUser)
    return true
  }

  const login = (email, password) => {
    const user = { email, name: email.split('@')[0], id: Date.now().toString() }
    localStorage.setItem('amazon_user', JSON.stringify(user))
    setUser(user)
    return true
  }

  const logout = () => {
    localStorage.removeItem('amazon_user')
    setUser(null)
  }

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}