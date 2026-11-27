import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../lib/auth'

export function Protected({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { session, profile, loading } = useAuth()
  if (loading) return <p className="px-5 py-24 text-center text-[#725f58]">Carregando...</p>
  if (!session) return <Navigate to="/login" replace />
  if (admin && profile?.role !== 'admin') return <Navigate to="/pedidos" replace />
  return <>{children}</>
}
