import { brl, statusLabel, type Order } from '../lib/store'

export function OrderRow({ order, actions }: { order: Order; actions?: React.ReactNode }) {
  const summary = order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')
  return (
    <article className="grid gap-4 border-t border-[#eaded8] px-5 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:px-6">
      <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#fff0e0] font-display text-lg text-[#a7232d]">{order.table}</div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold text-[#351c18]">Mesa {order.table}</p>
          <span className={`status-pill status-${order.status}`}>{statusLabel[order.status]}</span>
        </div>
        <p className="mt-1 text-sm text-[#725f58]">{summary} · {order.orderCode}</p>
        {actions && <div className="mt-3 flex flex-wrap gap-2">{actions}</div>}
      </div>
      <div className="sm:text-right">
        <p className="font-bold text-[#351c18]">{brl(order.total)}</p>
        <p className="mt-1 text-xs text-[#8b756c]">{new Date(order.createdAt).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} · {order.weight} g</p>
      </div>
    </article>
  )
}
