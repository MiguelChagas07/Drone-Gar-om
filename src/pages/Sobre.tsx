import { PageHero, CtaBand } from '../components/PageHero'

const values = [
  ['Hospitalidade primeiro', 'Tecnologia só faz sentido se libera a equipe para acolher melhor.'],
  ['Segurança sempre', 'Cada entrega passa por verificações de peso, distância e trava.'],
  ['Simplicidade', 'Se precisa de manual, ainda não está bom o bastante.'],
]
const timeline = [['2024', 'Protótipo com Arduino, sensor ultrassônico e célula de carga.'], ['2025', 'Primeiros testes em salão com entrega de bebidas.'], ['2026', 'Plataforma web, cardápio e gestão de frota para restaurantes.']]

export default function Sobre() {
  return (
    <>
      <PageHero eyebrow="Sobre" title="Serviço em movimento.">O AeroMesa nasceu da ideia de que o garçom deve passar mais tempo com o cliente e menos tempo carregando bandejas.</PageHero>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {values.map(([t, d]) => <div key={t} className="panel p-7"><h2 className="font-display text-2xl">{t}</h2><p className="mt-3 leading-7 text-[#725f58]">{d}</p></div>)}
        </div>
      </section>
      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Trajetória</p>
          <ol className="mt-8 space-y-6 border-l-2 border-[#eaded8] pl-8">
            {timeline.map(([y, t]) => <li key={y} className="relative"><span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full bg-[#a7232d] ring-4 ring-white" /><p className="font-display text-2xl text-[#a7232d]">{y}</p><p className="mt-1 text-[#725f58]">{t}</p></li>)}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
