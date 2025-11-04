import { useState, useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

/**
 * Custom hook for authentication (mock)
 * Provides user login/logout functionality
 */
export const useAuth = () => {
  const [user, setUser] = useLocalStorage('user', null)
  const [loading, setLoading] = useState(false)

  const login = useCallback(async (email, password) => {
    setLoading(true)
    try {
      // Mock login - in real app, call API
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const userData = {
        id: '1',
        email,
        name: email.split('@')[0],
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      }

      setUser(userData)
      return userData
    } catch (error) {
      console.error('Login error:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const isAuthenticated = !!user

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated,
  }
}