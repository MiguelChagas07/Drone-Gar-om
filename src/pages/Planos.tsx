import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'

const plans = [
  { name: 'Essencial', price: 'R$ 890', desc: 'Para salões que querem testar a entrega autônoma.', features: ['1 drone', 'Painel de pedidos', 'Cardápio ilimitado', 'Suporte por e-mail'], featured: false },
  { name: 'Operação', price: 'R$ 2.490', desc: 'Para restaurantes com fluxo constante de mesas.', features: ['Até 4 drones', 'Telemetria em tempo real', 'Histórico e relatórios', 'Suporte prioritário', 'Treinamento da equipe'], featured: true },
  { name: 'Rede', price: 'Sob consulta', desc: 'Para redes e hotéis com várias unidades.', features: ['Frota ilimitada', 'Multiunidade', 'Integração com PDV', 'Gerente de conta dedicado'], featured: false },
]

export default function Planos() {
  return (
    <>
      <PageHero eyebrow="Planos" title="Escolha o tamanho da sua frota.">Valores mensais ilustrativos. Fale com a equipe para uma proposta para a sua unidade.</PageHero>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <article key={p.name} className={`flex flex-col rounded-[2rem] border p-8 ${p.featured ? 'border-[#351c18] bg-[#351c18] text-white shadow-[0_30px_70px_rgba(62,30,23,.25)]' : 'border-[#eaded8] bg-white'}`}>
              {p.featured && <span className="mb-4 w-fit rounded-full bg-[#ffb146] px-3 py-1 text-xs font-bold text-[#351c18]">Mais escolhido</span>}
              <h2 className="font-display text-3xl">{p.name}</h2>
              <p className={`mt-2 ${p.featured ? 'text-[#dbc9c0]' : 'text-[#725f58]'}`}>{p.desc}</p>
              <p className="mt-6 font-display text-4xl tracking-[-0.04em]">{p.price}{p.price.startsWith('R$') && <span className="text-base font-sans font-medium opacity-60">/mês</span>}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => <li key={f} className="flex gap-3"><span className={p.featured ? 'text-[#ffb146]' : 'text-[#287a3e]'}>✓</span>{f}</li>)}
              </ul>
              <Link to={p.price === 'Sob consulta' ? '/contato' : '/cadastro'} className={`${p.featured ? 'btn-primary' : 'btn-secondary'} mt-8 justify-center`}>{p.price === 'Sob consulta' ? 'Falar com vendas' : 'Começar agora'}</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
