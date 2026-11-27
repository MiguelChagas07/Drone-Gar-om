import { PageHero, CtaBand } from '../components/PageHero'

const parts = [
  ['HC-SR04', 'Sensor ultrassônico', 'Mede a distância livre à frente do drone e pausa o deslocamento ao detectar obstáculos.', '2–400 cm'],
  ['HX711', 'Célula de carga', 'Confirma o peso da bandeja antes da decolagem e detecta retirada do prato na chegada.', 'até 2 kg'],
  ['Servo', 'Trava da bandeja', 'Mantém o prato fixo durante o trajeto e libera apenas na mesa de destino.', '180°'],
  ['Buzzer', 'Alerta sonoro', 'Sinaliza a chegada ao cliente e emite aviso em caso de falha ou bateria baixa.', '85 dB'],
  ['Bateria', 'Gestão de energia', 'Telemetria contínua e retorno automático à base quando a carga cai abaixo do limite.', '86% típica'],
  ['Plataforma', 'Painel web', 'Pedidos, cardápio e frota num só lugar, com atualização automática da telemetria.', 'Tempo real'],
]
const safety = ['Pausa automática diante de obstáculos', 'Trava só abre no destino confirmado', 'Pedido bloqueado se o peso não bater', 'Retorno à base com bateria baixa', 'Histórico completo de cada entrega']

export default function Tecnologia() {
  return (
    <>
      <PageHero eyebrow="Tecnologia" title="Inteligência embarcada, simples de operar.">Hardware aberto e confiável, controlado por uma plataforma pensada para quem está no salão.</PageHero>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 lg:grid-cols-3">
          {parts.map(([code, title, text, spec]) => (
            <article key={code} className="panel p-7">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#a7232d]">{code}</p>
              <h2 className="mt-4 font-display text-2xl">{title}</h2>
              <p className="mt-3 leading-7 text-[#725f58]">{text}</p>
              <p className="mt-5 inline-block rounded-full bg-[#f6f0e9] px-3 py-1 text-sm font-bold text-[#5d4841]">{spec}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-[#351c18] px-5 py-20 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-[#ffb146]">Segurança</p>
            <h2 className="mt-4 font-display text-4xl tracking-[-0.045em]">Pensado para falhar com segurança.</h2>
          </div>
          <ul className="space-y-3">
            {safety.map((s) => <li key={s} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.06] px-5 py-4"><span className="text-[#ffb146]">✓</span>{s}</li>)}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
