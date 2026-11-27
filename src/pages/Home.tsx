import { Link } from 'react-router-dom'

const steps = [
  { number: '01', title: 'Pedido recebido', text: 'A equipe informa a mesa e escolhe os itens pela plataforma.' },
  { number: '02', title: 'Carga confirmada', text: 'A célula de carga valida o peso e a bandeja é travada.' },
  { number: '03', title: 'Entrega segura', text: 'Sensores monitoram o trajeto e o buzzer sinaliza a chegada.' },
]
const telemetry = [
  ['HC-SR04', '185 cm', 'Distância livre'],
  ['HX711', '780 g', 'Carga confirmada'],
  ['Bateria', '86%', 'Autonomia estável'],
  ['Servo', 'Travada', 'Bandeja segura'],
]
const numbers = [['-40%', 'tempo de transporte da cozinha à mesa'], ['99,2%', 'entregas concluídas sem intervenção'], ['24/7', 'monitoramento da frota'], ['< 2 min', 'da confirmação à chegada']]
const highlights = [
  ['/cardapio', 'Cardápio', 'Veja os pratos que os drones já levam às mesas.'],
  ['/planos', 'Planos', 'Do salão pequeno à rede com várias unidades.'],
  ['/faq', 'Perguntas frequentes', 'Segurança, instalação, integração e suporte.'],
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-[#eaded8]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-10 lg:grid-cols-[.9fr_1.1fr] lg:px-8 lg:pb-24 lg:pt-16">
          <div className="relative z-10 flex flex-col justify-center">
            <p className="eyebrow">Logística autônoma para hospitalidade</p>
            <h1 className="mt-5 max-w-2xl font-display text-5xl leading-[.96] tracking-[-0.055em] text-[#351c18] sm:text-6xl lg:text-7xl">
              O pedido certo. <span className="text-[#a7232d]">Na mesa certa.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[#725f58]">
              O AeroChef conecta cozinha, salão e drones inteligentes para entregar pratos quentes com segurança — enquanto sua equipe cuida de quem importa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary min-h-12 justify-center" to="/cadastro">Criar conta gratuita</Link>
              <Link className="btn-secondary min-h-12 justify-center" to="/como-funciona">Conhecer a operação</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold text-[#725f58]">
              <span>Operação monitorada</span><span>Trava inteligente</span><span>Suporte incluído</span>
            </div>
          </div>
          <div className="relative min-h-[430px] lg:min-h-[560px]">
            <div className="absolute -right-28 -top-20 h-80 w-80 rounded-full bg-[#ffb146]/30 blur-3xl" />
            <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-[#351c18] shadow-[0_30px_90px_rgba(62,30,23,.22)]">
              <img src="/aeromesa-drone.png" alt="Drone AeroChef transportando uma refeição em um restaurante" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#351c18]/70 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-5 left-5 right-5 rounded-3xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:left-auto sm:w-72">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a7232d]">Entrega em curso</p>
                  <p className="mt-1 font-display text-xl text-[#351c18]">Mesa 12</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#e6f4e8] text-sm font-black text-[#287a3e]">86%</span>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#eaded8]"><div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#a7232d] to-[#ff9f2e]" /></div>
              <p className="mt-3 text-sm font-semibold text-[#725f58]">Aero 01 · 1 min para chegada</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#eaded8] bg-white px-5 py-14 lg:px-8">
        <dl className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {numbers.map(([n, label]) => (
            <div key={n}><dt className="font-display text-4xl tracking-[-0.04em] text-[#a7232d]">{n}</dt><dd className="mt-2 text-sm text-[#725f58]">{label}</dd></div>
          ))}
        </dl>
      </section>

      <section className="bg-[#fff3e6] px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <img src="/aerochef-mascote.png" alt="AeroChef, o drone chef que leva o pedido até a mesa" className="mx-auto w-full max-w-sm drop-shadow-[0_20px_30px_rgba(62,30,23,.25)]" />
          <div>
            <p className="eyebrow">Conheça o AeroChef</p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              O ajudante que nunca perde uma mesa.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#725f58]">
              Com chapéu de chef e bandeja protegida, o AeroChef leva cada prato quentinho da cozinha até o cliente, enquanto sua equipe cuida de quem importa.
            </p>
            <Link className="btn-primary mt-8" to="/como-funciona">Ver como funciona</Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="eyebrow">Do balcão à mesa</p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">Uma entrega fluida, sem tirar a hospitalidade de cena.</h2>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-[#eaded8] bg-[#eaded8] md:grid-cols-3">
            {steps.map((s) => (
              <article className="bg-white p-7 sm:p-9" key={s.number}>
                <span className="font-display text-5xl text-[#edc4b1]">{s.number}</span>
                <h3 className="mt-10 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 leading-7 text-[#725f58]">{s.text}</p>
              </article>
            ))}
          </div>
          <Link className="mt-8 inline-flex font-bold text-[#a7232d] hover:underline" to="/como-funciona">Ver a jornada completa →</Link>
        </div>
      </section>

      <section className="bg-[#351c18] px-5 py-24 text-white lg:px-8 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
          <div>
            <p className="eyebrow text-[#ffb146]">Inteligência embarcada</p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">Cada movimento sob controle.</h2>
            <p className="mt-6 max-w-lg leading-8 text-[#dbc9c0]">Sensores de distância e peso, trava servoacionada e alerta sonoro trabalham juntos para uma jornada previsível e segura.</p>
            <Link className="mt-8 inline-flex font-bold text-[#ffb146] hover:text-white" to="/tecnologia">Conhecer a tecnologia →</Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {telemetry.map(([label, value, desc]) => (
              <div className="rounded-3xl border border-white/10 bg-white/[.06] p-6" key={label}>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#ffb146]">{label}</p>
                <p className="mt-5 font-display text-3xl">{value}</p>
                <p className="mt-2 text-sm text-[#c7b1a7]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {highlights.map(([to, title, text]) => (
            <Link key={to} to={to} className="panel group p-7 transition hover:-translate-y-1">
              <h3 className="font-display text-2xl">{title}</h3>
              <p className="mt-3 leading-7 text-[#725f58]">{text}</p>
              <span className="mt-6 inline-block font-bold text-[#a7232d] group-hover:underline">Abrir →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}