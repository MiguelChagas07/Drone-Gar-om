import { useState, type FormEvent } from 'react'
import { PageHero } from '../components/PageHero'

export default function Contato() {
  const [sent, setSent] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = `Nome: ${d.get('name')}\nRestaurante: ${d.get('company')}\n\n${d.get('message')}`
    window.location.href = `mailto:contato@aeromesa.com.br?subject=${encodeURIComponent('Contato pelo site')}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <>
      <PageHero eyebrow="Contato" title="Vamos conversar sobre a sua operação." />
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <form onSubmit={submit} className="panel space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label><span className="field-label">Nome</span><input className="field-input" name="name" required /></label>
              <label><span className="field-label">Restaurante / hotel</span><input className="field-input" name="company" required /></label>
            </div>
            <label className="block"><span className="field-label">Mensagem</span><textarea className="field-input min-h-36 py-3" name="message" required /></label>
            {sent && <p className="alert-success" role="status">Abrimos seu app de e-mail com a mensagem pronta para enviar.</p>}
            <button className="btn-primary min-h-12" type="submit">Enviar mensagem</button>
          </form>
          <aside className="space-y-4">
            {[['E-mail', 'contato@aeromesa.com.br'], ['Atendimento', 'Seg a sex · 9h às 18h'], ['Suporte à frota', 'Monitoramento 24/7 para clientes']].map(([t, d]) => (
              <div key={t} className="panel p-6"><p className="eyebrow">{t}</p><p className="mt-2 font-display text-xl">{d}</p></div>
            ))}
          </aside>
        </div>
      </section>
    </>
  )
}
