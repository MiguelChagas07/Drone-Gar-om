import { supabase, type Drone } from '../lib/supabase'
import { useQuery } from '../lib/useQuery'
import { Telemetry } from './Pedidos'

const droneStatus: Record<string, [string, string]> = {
  disponivel: ['Disponível', 'bg-[#3ca35a]'],
  'em-uso': ['Em uso', 'bg-[#ff9f2e]'],
  manutencao: ['Em manutenção', 'bg-[#a7232d]'],
  desativado: ['Desativado', 'bg-[#ae9c94]'],
}

export default function Frota() {
  const { data, error, loading } = useQuery(async () => {
    const { data, error } = await supabase.from('drones').select('*').order('code')
    if (error) throw error
    return data as Drone[]
  }, [], 8000)
  const drones = data ?? []

  return (
    <div className="bg-[#f6f0e9]">
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8 lg:py-12">
        <p className="eyebrow">Telemetria</p>
        <h1 className="mt-3 font-display text-4xl tracking-[-0.045em] sm:text-5xl">Frota de drones</h1>
        <p className="mt-3 text-[#725f58]">Atualizada automaticamente a cada poucos segundos.</p>
        {error && <p className="alert-error mt-6">{error}</p>}
        {loading && <p className="mt-6 text-[#725f58]">Carregando frota...</p>}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {drones.map((d) => {
            const [label, dot] = droneStatus[d.status] ?? [d.status, 'bg-[#ae9c94]']
            return (
              <section key={d.id} className="panel p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl">{d.code}</h2>
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-[#5d4841]"><span className={`status-dot ${dot}`} />{label}</span>
                </div>
                <dl className="mt-6 space-y-4">
                  <Telemetry label="Bateria" value={`${d.battery_pct}%`} progress={d.battery_pct} />
                  <Telemetry label="Distância livre" value={`${d.distance_cm} cm`} />
                  <Telemetry label="Peso na bandeja" value={`${d.tray_weight_g} g`} />
                  <Telemetry label="Trava" value={d.tray_locked ? 'Ativada' : 'Aberta'} />
                  <Telemetry label="Buzzer" value={d.buzzer_active ? 'Ativo' : 'Silencioso'} />
                </dl>
              </section>
            )
          })}
        </div>
        {!loading && !error && drones.length === 0 && <p className="mt-8 text-[#725f58]">Nenhum drone cadastrado.</p>}
      </div>
    </div>
  )
}