import { PageHero, CtaBand } from '../components/PageHero'

const journey = [
  ['Pedido', 'A equipe do salão informa a mesa e seleciona o item no painel. O total é calculado no servidor a partir do cardápio.'],
  ['Preparo', 'A cozinha recebe o pedido na hora. O status fica "Em preparo" até o prato ser finalizado.'],
  ['Carga', 'O prato é colocado na bandeja. A célula de carga confere o peso esperado e o servo trava a bandeja.'],
  ['Voo', 'O drone segue a rota até a mesa. O sensor ultrassônico pausa o deslocamento diante de qualquer obstáculo.'],
  ['Chegada', 'O buzzer avisa o cliente, a bandeja destrava e o pedido passa a "Entregue".'],
]
const roles = [
  ['Equipe do salão', 'Lança pedidos, acompanha o status de cada mesa e vê a telemetria do drone em uso.'],
  ['Cozinha', 'Recebe a fila em tempo real e libera o prato para o drone sem trocar de tela.'],
  ['Administrador', 'Gerencia o cardápio, a frota e o andamento de todos os pedidos da unidade.'],
]

export default function ComoFunciona() {
  return (
    <>
      <PageHero eyebrow="Como funciona" title="Da cozinha à mesa em cinco passos.">Cada etapa é registrada na plataforma, para que a equipe saiba onde está cada pedido a qualquer momento.</PageHero>
      <section className="px-5 py-20 lg:px-8">
        <ol className="mx-auto max-w-4xl space-y-4">
          {journey.map(([title, text], i) => (
            <li key={title} className="panel grid gap-4 p-6 sm:grid-cols-[auto_1fr] sm:p-8">
              <span className="font-display text-5xl text-[#edc4b1]">{String(i + 1).padStart(2, '0')}</span>
              <div><h2 className="font-display text-2xl">{title}</h2><p className="mt-2 leading-7 text-[#725f58]">{text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Quem usa</p>
          <h2 className="mt-4 font-display text-4xl tracking-[-0.045em]">Uma plataforma, três perfis.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {roles.map(([t, d]) => <div key={t} className="rounded-3xl border border-[#eaded8] bg-[#fffaf5] p-7"><h3 className="font-display text-xl">{t}</h3><p className="mt-3 leading-7 text-[#725f58]">{d}</p></div>)}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
