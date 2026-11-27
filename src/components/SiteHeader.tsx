import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Brand } from './Brand'
import { logout, useCurrentUser } from '../lib/store'

const publicLinks = [
  { to: '/como-funciona', label: 'Como funciona' },
  { to: '/tecnologia', label: 'Tecnologia' },
  { to: '/cardapio', label: 'Cardápio' },
  { to: '/sobre', label: 'Sobre' },
  { to: '/contato', label: 'Contato' },
]

const linkClass = ({ isActive }: { isActive: boolean }) => `nav-link inline-flex ${isActive ? 'nav-link-active' : ''}`

export function SiteHeader({ variant = 'public' }: { variant?: 'public' | 'app' }) {
  const user = useCurrentUser()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const links = user
    ? [
        { to: '/pedidos', label: 'Pedidos' },
        { to: '/frota', label: 'Frota' },
        ...(user.role === 'admin' ? [{ to: '/administrador', label: 'Administrador' }] : []),
      ]
    : publicLinks

  const onLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className={`sticky top-0 z-40 border-b border-[#eaded8] backdrop-blur ${variant === 'app' ? 'bg-[#fffaf5]/95' : 'bg-[#fffaf5]/90'}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <>
              <span className="mr-2 text-sm font-semibold text-[#725f58]">Olá, {user.name.split(' ')[0]}</span>
              <button className="btn-secondary" onClick={onLogout}>Sair</button>
            </>
          ) : (
            <>
              <Link className="btn-secondary" to="/login">Entrar</Link>
              <Link className="btn-primary" to="/cadastro">Começar agora</Link>
            </>
          )}
        </div>
        <button
          className="btn-secondary lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-[#eaded8] bg-[#fffaf5] px-5 py-4 lg:hidden" aria-label="Navegação móvel">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>{l.label}</NavLink>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            {user ? (
              <button className="btn-secondary" onClick={onLogout}>Sair</button>
            ) : (
              <>
                <Link className="btn-secondary" to="/login" onClick={() => setOpen(false)}>Entrar</Link>
                <Link className="btn-primary" to="/cadastro" onClick={() => setOpen(false)}>Começar agora</Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}
