import { useState, type FormEvent } from 'react'
import { brl, supabase, type MenuItem } from '../lib/supabase'

export function OrderForm({ items, onCreated }: { items: MenuItem[]; onCreated: () => void }) {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [pending, setPending] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    setPending(true); setError(undefined); setSuccess(undefined)
    const { data, error } = await supabase.rpc('create_order', {
      p_table: Number(d.get('table')),
      p_menu_item: String(d.get('menuItem')),
      p_quantity: Number(d.get('quantity')),
    })
    setPending(false)
    if (error) return setError(error.message)
    setSuccess(`Pedido ${(data as { order_code: string }).order_code} enviado para a cozinha.`)
    form.reset()
    onCreated()
  }

  return (
    <form onSubmit={submit} className="panel p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Novo pedido</p>
          <h2 className="mt-2 font-display text-2xl text-[#351c18]">Enviar para a cozinha</h2>
        </div>
        <span className="status-dot bg-[#ff9f2e]" aria-hidden />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-[.65fr_1.5fr_.65fr]">
        <label>
          <span className="field-label">Mesa</span>
          <input className="field-input" name="table" type="number" min="1" max="999" placeholder="12" required />
        </label>
        <label>
          <span className="field-label">Item do cardápio</span>
          <select className="field-input" name="menuItem" required defaultValue="">
            <option value="" disabled>Selecione um item</option>
            {items.map((i) => <option value={i.id} key={i.id}>{i.name} · {brl(i.price)}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Quantidade</span>
          <input className="field-input" name="quantity" type="number" min="1" max="20" defaultValue="1" required />
        </label>
      </div>
      {items.length === 0 && <p className="alert-error mt-4">O cardápio ainda não possui itens disponíveis.</p>}
      {error && <p className="alert-error mt-4" role="alert">{error}</p>}
      {success && <p className="alert-success mt-4" role="status">{success}</p>}
      <button className="btn-primary mt-5 w-full justify-center sm:w-auto" type="submit" disabled={pending || !items.length}>
        {pending ? 'Enviando pedido...' : 'Enviar pedido'}
      </button>
    </form>
  )
}
