import { Link } from 'react-router-dom'
import { OrderForm } from '../components/OrderForm'
import { useAuth } from '../lib/auth'
import { brl, labelOf, supabase, type Drone, type MenuItem, type Order } from '../lib/supabase'
import { useQuery } from '../lib/useQuery'

export function Telemetry({ label, value, progress }: { label: string; value: string; progress?: number }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <dt className="text-[#725f58]">{label}</dt>
        <dd className="font-bold text-[#351c18]">{value}</dd>
      </div>
      {progress !== undefined && (
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#eaded8]">
          <div className="h-full rounded-full bg-gradient-to-r from-[#a7232d] to-[#ff9f2e]" style={{ width: `${Math.max(0, Math.min(progress, 100))}%` }} />
        </div>
      )}
    </div>
  )
}

export default function Pedidos() {
  const { profile } = useAuth()
  const menu = useQuery(async () => {
    const { data, error } = await supabase.from('menu_items').select('*').eq('active', true).order('name')
    if (error) throw error
    return data as MenuItem[]
  })
  const orders = useQuery(async () => {
    const { data, error, count } = await supabase.from('orders').select('*, order_items(item_name, quantity, unit_price)', { count: 'exact' }).order('created_at', { ascending: false }).limit(20)
    if (error) throw error
    return { docs: data as Order[], total: count ?? 0 }
  }, [], 8000)
  const drones = useQuery(async () => {
    const { data, error } = await supabase.from('drones').select('*').order('code').limit(1)
    if (error) throw error
    return data as Drone[]
  }, [], 8000)

  const drone = drones.data?.[0]
  const list = orders.data?.docs ?? []

  return (
    <div className="bg-[#f6f0e9]">
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Unidade · {profile?.unit || '—'}</p>
            <h1 className="mt-3 font-display text-4xl tracking-[-0.045em] sm:text-5xl">Pedidos e entregas</h1>
            <p className="mt-3 text-[#725f58]">Olá, {profile?.name || 'equipe'}. Acompanhe a operação do salão em um só lugar.</p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#cfe4d3] bg-[#edf8ef] px-4 py-2 text-sm font-bold text-[#287a3e]"><span className="status-dot bg-[#3ca35a]" /> Sistema operacional</span>
        </div>

        <div className="mt-9 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <OrderForm items={menu.data ?? []} onCreated={orders.reload} />
            <section className="panel overflow-hidden">
              <div className="flex items-center justify-between px-5 py-5 sm:px-6">
                <div><p className="eyebrow">Fluxo de hoje</p><h2 className="mt-2 font-display text-2xl">Pedidos recentes</h2></div>
                <span className="rounded-full bg-[#f6f0e9] px-3 py-1 text-sm font-bold text-[#725f58]">{orders.data?.total ?? 0}</span>
              </div>
              {orders.error && <p className="alert-error mx-5 mb-5">{orders.error}</p>}
              {list.length ? list.map((o) => (
                <article className="grid gap-4 border-t border-[#eaded8] px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-6" key={o.id}>
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0e0] font-display text-lg text-[#a7232d]">{o.table_number}</div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold">Mesa {o.table_number}</p>
                      <span className={`status-pill status-${o.status}`}>{labelOf(o.status)}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#725f58]">{o.order_items?.[0]?.quantity ?? 1}× {o.order_items?.[0]?.item_name ?? 'Item do cardápio'} · {o.order_code}</p>
                  </div>
                  <div className="sm:text-right">
                    <p className="font-bold">{brl(o.total)}</p>
                    <p className="mt-1 text-xs text-[#8b756c]">{new Date(o.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                </article>
              )) : (
                <div className="border-t border-[#eaded8] px-6 py-12 text-center">
                  <p className="font-display text-xl">A cozinha está pronta.</p>
                  <p className="mt-2 text-sm text-[#725f58]">Seu primeiro pedido aparecerá aqui.</p>
                </div>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            <section className="panel p-5">
              <div className="flex items-center justify-between">
                <div><p className="eyebrow">Frota</p><h2 className="mt-2 font-display text-xl">{drone?.code ?? 'Sem drone'}</h2></div>
                <span className="status-dot bg-[#3ca35a]" />
              </div>
              {drone ? (
                <dl className="mt-6 space-y-4">
                  <Telemetry label="Bateria" value={`${drone.battery_pct}%`} progress={drone.battery_pct} />
                  <Telemetry label="Distância livre" value={`${drone.distance_cm} cm`} />
                  <Telemetry label="Peso na bandeja" value={`${drone.tray_weight_g} g`} />
                  <Telemetry label="Trava" value={drone.tray_locked ? 'Ativada' : 'Aberta'} />
                </dl>
              ) : <p className="mt-5 text-sm text-[#725f58]">Cadastre um drone para ver a telemetria.</p>}
              <Link to="/frota" className="mt-6 inline-block text-sm font-bold text-[#a7232d] hover:underline">Ver toda a frota →</Link>
            </section>
            <section className="rounded-3xl bg-[#351c18] p-6 text-white shadow-sm">
              <p className="eyebrow text-[#ffb146]">Segurança ativa</p>
              <p className="mt-3 font-display text-2xl">Rota monitorada</p>
              <p className="mt-3 text-sm leading-6 text-[#d8c4bb]">O sensor ultrassônico pausa o deslocamento automaticamente ao detectar um obstáculo.</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  )
}