"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { getUser, setUser, logoutUser, type User } from "./storage"

interface AuthContextType {
  user: User | null
  loading: boolean
  error: string | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check if user is logged in on mount
    const savedUser = getUser()
    if (savedUser) {
      setUserState(savedUser)
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error("Email and password required")
    }

    const userData: User = {
      uid: `user_${Date.now()}`,
      email,
    }
    setUser(userData)
    setUserState(userData)
  }

  const register = async (email: string, password: string) => {
    if (!email || !password) {
      throw new Error("Email and password required")
    }
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters")
    }

    const userData: User = {
      uid: `user_${Date.now()}`,
      email,
    }
    setUser(userData)
    setUserState(userData)
  }

  const logout = () => {
    logoutUser()
    setUserState(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
