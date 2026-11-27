import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="px-5 py-32 text-center">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-4 font-display text-5xl tracking-[-0.05em]">Esta rota não existe.</h1>
      <p className="mt-4 text-[#725f58]">O drone procurou por toda parte e não encontrou essa página.</p>
      <Link className="btn-primary mt-8" to="/">Voltar ao início</Link>
    </section>
  )
}
