import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Brand } from './Brand'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'

const publicLinks = [
  ['/como-funciona', 'Como funciona'],
  ['/tecnologia', 'Tecnologia'],
  ['/cardapio', 'Cardápio'],
  ['/planos', 'Planos'],
  ['/sobre', 'Sobre'],
]

const navClass = ({ isActive }: { isActive: boolean }) => `nav-link inline-flex ${isActive ? 'active' : ''}`

function Header() {
  const { session, profile } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const links: string[][] = session
    ? [['/pedidos', 'Pedidos'], ['/frota', 'Frota'], ...(profile?.role === 'admin' ? [['/administrador', 'Administrador']] : []), ['/cardapio', 'Cardápio']]
    : publicLinks

  async function logout() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#eaded8] bg-[#fffaf5]/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={navClass}>{label}</NavLink>)}
        </nav>
        <div className="flex items-center gap-2">
          {session ? (
            <button className="btn-secondary" onClick={logout}>Sair</button>
          ) : (
            <>
              <Link className="btn-secondary" to="/login">Entrar</Link>
              <Link className="btn-primary hidden sm:inline-flex" to="/cadastro">Começar agora</Link>
            </>
          )}
          <button className="btn-secondary px-3 lg:hidden" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-[#eaded8] bg-[#fffaf5] px-5 py-3 lg:hidden" aria-label="Menu móvel">
          {links.map(([to, label]) => <NavLink key={to} to={to} className={(s) => `${navClass(s)} w-full`}>{label}</NavLink>)}
        </nav>
      )}
    </header>
  )
}

function Footer() {
  const cols: [string, string[][]][] = [
    ['Produto', [['/como-funciona', 'Como funciona'], ['/tecnologia', 'Tecnologia'], ['/cardapio', 'Cardápio'], ['/planos', 'Planos']]],
    ['Empresa', [['/sobre', 'Sobre'], ['/faq', 'Perguntas frequentes'], ['/contato', 'Contato']]],
    ['Conta', [['/login', 'Entrar'], ['/cadastro', 'Criar conta'], ['/redefinir-senha', 'Redefinir senha']]],
  ]
  return (
    <footer className="border-t border-[#eaded8] bg-white px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Brand />
          <p className="mt-4 max-w-xs text-sm leading-6 text-[#8b756c]">Soluções inteligentes para operações que acolhem.</p>
        </div>
        {cols.map(([title, items]) => (
          <div key={title}>
            <p className="eyebrow">{title}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {items.map(([to, label]) => <li key={to}><Link className="text-[#5d4841] hover:text-[#a7232d]" to={to}>{label}</Link></li>)}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-[#eaded8] pt-6 text-xs text-[#8b756c]">© {new Date().getFullYear()} AeroMesa. Todos os direitos reservados.</p>
    </footer>
  )
}

export function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
    </div>
  )
}
