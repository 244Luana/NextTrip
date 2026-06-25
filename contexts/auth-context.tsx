"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
  id: string
  name: string
  email: string
  avatar?: string
  hasCompletedOnboarding: boolean
  preferences?: UserPreferences
}

interface UserPreferences {
  travelTypes: string[]
  travelCompanions: string[]
  budgetRange: string
  mainInterests: string[]
  transportPreferences: string[]
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateUser: (updates: Partial<User>) => void
  completeOnboarding: (preferences: UserPreferences) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const DEMO_USER: User = {
  id: '1',
  name: 'Sofia Almeida',
  email: 'sofia@email.com',
  avatar: '/avatar-sofia.jpg',
  hasCompletedOnboarding: false,
  preferences: undefined
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('nexttrip_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (email && password) {
      const loggedUser = { ...DEMO_USER, email }
      setUser(loggedUser)
      localStorage.setItem('nexttrip_user', JSON.stringify(loggedUser))
      setIsLoading(false)
      return true
    }
    setIsLoading(false)
    return false
  }

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (name && email && password) {
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        hasCompletedOnboarding: false
      }
      setUser(newUser)
      localStorage.setItem('nexttrip_user', JSON.stringify(newUser))
      setIsLoading(false)
      return true
    }
    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('nexttrip_user')
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem('nexttrip_user', JSON.stringify(updatedUser))
    }
  }

  const completeOnboarding = (preferences: UserPreferences) => {
    if (user) {
      const updatedUser = { ...user, hasCompletedOnboarding: true, preferences }
      setUser(updatedUser)
      localStorage.setItem('nexttrip_user', JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isLoading, 
        isAuthenticated: !!user, 
        login, 
        register, 
        logout, 
        updateUser,
        completeOnboarding 
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
