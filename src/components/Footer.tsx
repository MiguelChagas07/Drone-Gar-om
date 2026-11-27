import { Link } from 'react-router-dom'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="border-t border-[#eaded8] bg-white px-5 py-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          <Brand />
          <p className="mt-5 max-w-xs text-sm leading-6 text-[#8b756c]">Soluções inteligentes para operações que acolhem.</p>
        </div>
        <FooterCol title="Produto" links={[['/como-funciona', 'Como funciona'], ['/tecnologia', 'Tecnologia'], ['/cardapio', 'Cardápio']]} />
        <FooterCol title="Empresa" links={[['/sobre', 'Sobre'], ['/contato', 'Contato']]} />
        <FooterCol title="Conta" links={[['/login', 'Entrar'], ['/cadastro', 'Criar conta'], ['/redefinir-senha', 'Esqueci a senha']]} />
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-[#eaded8] pt-6 text-xs text-[#8b756c]">© {new Date().getFullYear()} AeroMesa. Todos os direitos reservados.</p>
    </footer>
  )
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <p className="eyebrow">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map(([to, label]) => (
          <li key={to}><Link className="text-sm font-semibold text-[#5d4841] hover:text-[#a7232d]" to={to}>{label}</Link></li>
        ))}
      </ul>
    </div>
  )
}
