import { Link } from 'react-router-dom'
import { AdminMenu } from '../components/AdminMenu'
import { supabase, type MenuItem } from '../lib/supabase'
import { useQuery } from '../lib/useQuery'

function Summary({ label, value }: { label: string; value: number }) {
  return <div className="panel p-5"><p className="text-sm font-semibold text-[#725f58]">{label}</p><p className="mt-3 font-display text-3xl">{value}</p></div>
}

export default function Administrador() {
  const { data, error, reload } = useQuery(async () => {
    const [menu, orders, drones] = await Promise.all([
      supabase.from('menu_items').select('*').order('name'),
      supabase.from('orders').select('id', { count: 'exact', head: true }),
      supabase.from('drones').select('id', { count: 'exact', head: true }),
    ])
    if (menu.error) throw menu.error
    return { items: menu.data as MenuItem[], orders: orders.count ?? 0, drones: drones.count ?? 0 }
  })

  return (
    <div className="bg-[#f6f0e9]">
      <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8 lg:py-12">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Área protegida</p>
            <h1 className="mt-3 font-display text-4xl tracking-[-0.045em] sm:text-5xl">Administrador</h1>
            <p className="mt-3 text-[#725f58]">Gerencie o cardápio que aparece para a equipe do salão.</p>
          </div>
          <div className="flex gap-2">
            <Link className="btn-secondary justify-center" to="/administrador/pedidos">Gerenciar pedidos</Link>
            <Link className="btn-secondary justify-center" to="/frota">Ver frota</Link>
          </div>
        </div>
        {error && <p className="alert-error mt-6">{error}</p>}
        <section className="mt-8 grid gap-3 sm:grid-cols-3">
          <Summary label="Itens no cardápio" value={data?.items.length ?? 0} />
          <Summary label="Pedidos registrados" value={data?.orders ?? 0} />
          <Summary label="Drones conectados" value={data?.drones ?? 0} />
        </section>
        <div className="mt-6"><AdminMenu items={data?.items ?? []} onChange={reload} /></div>
      </div>
    </div>
  )
}
