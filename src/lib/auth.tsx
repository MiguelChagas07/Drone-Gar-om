import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase, type Profile } from './supabase'

type AuthCtx = {
  session: Session | null
  profile: Profile | null
  loading: boolean
  recovery: boolean
}
const Ctx = createContext<AuthCtx>({ session: null, profile: null, loading: true, recovery: false })
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [recovery, setRecovery] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      if (!data.session) setLoading(false)
    })
    const { data } = supabase.auth.onAuthStateChange((event, s) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      setSession(s)
      if (!s) { setProfile(null); setLoading(false) }
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const userId = session?.user.id
  useEffect(() => {
    if (!userId) return
    let cancelled = false
    supabase.from('profiles').select('*').eq('id', userId).single().then(({ data }) => {
      if (cancelled) return
      setProfile(data as Profile | null)
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [userId])

  return <Ctx.Provider value={{ session, profile, loading, recovery }}>{children}</Ctx.Provider>
}
