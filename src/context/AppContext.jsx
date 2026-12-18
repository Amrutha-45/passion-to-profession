import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '../services/supabase'
import {
  ensureStudentProfile,
  fetchLatestPassionResult,
  fetchPassionHistory,
  fetchUserProfile,
} from '../services/dataService'

const AppContext = createContext(null)

function mapAuthUser(sessionUser) {
  if (!sessionUser) return null
  const meta = sessionUser.user_metadata || {}
  return {
    id: sessionUser.id,
    email: sessionUser.email || '',
    name: meta.full_name || meta.name || 'Student',
    phone: meta.phone || '',
    collegeName: meta.college_name || '',
  }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [latestPassion, setLatestPassion] = useState(null)
  const [passionHistory, setPassionHistory] = useState([])
  const [authError, setAuthError] = useState('')
  const [ready, setReady] = useState(!isSupabaseConfigured)

  useEffect(() => {
    // Clean up any legacy localStorage demo keys
    localStorage.removeItem('p2p_demo_student_v1')
    localStorage.removeItem('p2p_student_demo_v2')

    if (!isSupabaseConfigured || !supabase) {
      setReady(true)
      return
    }

    let mounted = true
    supabase.auth
      .getSession()
      .then(({ data, error }) => {
        if (!mounted) return
        if (error) {
          setAuthError(error.message)
        }
        setUser(mapAuthUser(data?.session?.user))
        setReady(true)
      })
      .catch((err) => {
        if (mounted) {
          setAuthError(err?.message || 'Unable to verify authentication session.')
          setReady(true)
        }
      })

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return
      setUser(mapAuthUser(session?.user))
      setReady(true)
    })

    return () => {
      mounted = false
      sub.subscription.unsubscribe()
    }
  }, [])

  const refreshStudentData = useCallback(async () => {
    if (!user || !isSupabaseConfigured || !supabase) {
      setProfile(null)
      setLatestPassion(null)
      setPassionHistory([])
      return
    }
    try {
      let prof = await fetchUserProfile(user.id)
      if (!prof) {
        prof = await ensureStudentProfile(user)
      }
      const [latest, history] = await Promise.all([
        fetchLatestPassionResult(user.id),
        fetchPassionHistory(user.id),
      ])
      setProfile(prof)
      setLatestPassion(latest)
      setPassionHistory(history)
    } catch (err) {
      console.error('Failed to load student data from Supabase:', err.message)
    }
  }, [user])

  useEffect(() => {
    refreshStudentData()
  }, [refreshStudentData])

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.error('Logout error:', error.message)
      }
    }
    setUser(null)
    setProfile(null)
    setLatestPassion(null)
    setPassionHistory([])
  }, [])

  return (
    <AppContext.Provider
      value={{
        user,
        profile,
        latestPassion,
        passionHistory,
        refreshStudentData,
        ready,
        logout,
        authError,
        isSupabaseConfigured,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
