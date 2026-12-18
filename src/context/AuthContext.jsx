import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [demo, setDemo] = useState(false)

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false)
      return
    }
    let mounted = true
    const loadProfile = async authUser => {
      if (!authUser) { if (mounted) { setUser(null); setProfile(null); setDemo(false) }; return }
      const [{ data: profileData }, { data: roleData }] = await Promise.all([
        supabase.from('profiles').select('full_name,preferred_language,state,mobile').eq('id', authUser.id).maybeSingle(),
        supabase.from('user_roles').select('role').eq('user_id', authUser.id).maybeSingle(),
      ])
      if (mounted) {
        setUser(authUser)
        setProfile({ ...profileData, role: roleData?.role || 'student' })
        setDemo(false)
      }
    }
    supabase.auth.getSession().then(({ data }) => loadProfile(data.session?.user || null)).finally(() => mounted && setLoading(false))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      loadProfile(session?.user || null).finally(() => mounted && setLoading(false))
    })
    return () => { mounted = false; listener.subscription.unsubscribe() }
  }, [])

  const value = useMemo(() => ({
    user, profile, loading, demo, configured: isSupabaseConfigured,
    signUp: async ({ fullName, email, password, mobile, state, language }) => {
      if (!supabase) throw new Error('Cloud sign-up is unavailable until Supabase is configured. Use the demo to explore the academy.')
      const { data, error } = await supabase.auth.signUp({
        email, password,
        options: { emailRedirectTo: `${window.location.origin}/login`, data: { full_name: fullName, mobile, state, preferred_language: language } },
      })
      if (error) throw error
      return data
    },
    signIn: async (email, password) => {
      if (!supabase) throw new Error('Supabase is not configured yet. You can enter the demo academy below.')
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      return data
    },
    signOut: async () => {
      if (supabase) await supabase.auth.signOut()
      setUser(null); setProfile(null)
    },
    resetPassword: async email => {
      if (!supabase) throw new Error('Password reset becomes available after Supabase setup.')
      const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` })
      if (error) throw error
    },
    updatePassword: async password => {
      if (!supabase) throw new Error('Password reset becomes available after Supabase setup.')
      const { error } = await supabase.auth.updateUser({ password })
      if (error) throw error
    },
  }), [user, profile, loading, demo])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
