import { Link } from 'react-router-dom'
import { brl, labelOf, supabase, type Order, type OrderStatus } from '../lib/supabase'
import { useQuery } from '../lib/useQuery'

const flow: OrderStatus[] = ['em-preparo', 'aguardando-drone', 'em-entrega', 'entregue']

export default function AdminPedidos() {
  const { data, error, loading, reload } = useQuery(async () => {
    const { data, error } = await supabase.from('orders').select('*, order_items(item_name, quantity, unit_price)').order('created_at', { ascending: false }).limit(100)
    if (error) throw error
    return data as Order[]
  }, [], 8000)

  async function setStatus(id: string, status: OrderStatus) {
    const { error } = await supabase.from('orders').update({ status }).eq('id', id)
    if (error) alert(error.message)
    reload()
  }

  return (
    <div className="bg-[#f6f0e9]">
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8 lg:py-12">
        <Link to="/administrador" className="text-sm font-bold text-[#a7232d] hover:underline">← Administrador</Link>
        <h1 className="mt-3 font-display text-4xl tracking-[-0.045em] sm:text-5xl">Gerenciar pedidos</h1>
        <p className="mt-3 text-[#725f58]">Avance o status de cada pedido conforme a cozinha e os drones trabalham.</p>
        {error && <p className="alert-error mt-6">{error}</p>}
        {loading && <p className="mt-6 text-[#725f58]">Carregando...</p>}
        <section className="panel mt-8 overflow-hidden">
          {(data ?? []).map((o) => {
            const next = flow[flow.indexOf(o.status) + 1]
            const closed = o.status === 'entregue' || o.status === 'cancelado'
            return (
              <article key={o.id} className="grid gap-3 border-t border-[#eaded8] px-5 py-4 first:border-t-0 sm:grid-cols-[1fr_auto] sm:items-center sm:px-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold">Mesa {o.table_number} · {o.order_code}</p>
                    <span className={`status-pill status-${o.status}`}>{labelOf(o.status)}</span>
                  </div>
                  <p className="mt-1 text-sm text-[#725f58]">{(o.order_items ?? []).map((i) => `${i.quantity}× ${i.item_name}`).join(', ')} · {brl(o.total)} · {new Date(o.created_at).toLocaleString('pt-BR')}</p>
                </div>
                {!closed && (
                  <div className="flex gap-2">
                    {next && <button className="btn-primary" onClick={() => setStatus(o.id, next)}>Avançar: {labelOf(next)}</button>}
                    <button className="btn-danger" onClick={() => setStatus(o.id, 'cancelado')}>Cancelar</button>
                  </div>
                )}
              </article>
            )
          })}
          {!loading && !data?.length && <p className="px-6 py-12 text-center text-[#725f58]">Nenhum pedido registrado.</p>}
        </section>
      </div>
    </div>
  )
}