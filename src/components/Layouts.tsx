import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'
import { Footer } from './Footer'
import { useCurrentUser } from '../lib/store'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function PublicLayout() {
  return (
    <>
      <ScrollToTop />
      <SiteHeader />
      <Outlet />
      <Footer />
    </>
  )
}

export function AppLayout({ admin = false }: { admin?: boolean }) {
  const user = useCurrentUser()
  if (!user) return <Navigate to="/login" replace />
  if (admin && user.role !== 'admin') return <Navigate to="/pedidos" replace />
  return (
    <div className="min-h-screen bg-[#f6f0e9]">
      <ScrollToTop />
      <SiteHeader variant="app" />
      <Outlet />
    </div>
  )
}
