import { useState, type FormEvent } from 'react'
import { brl, supabase, type MenuItem } from '../lib/supabase'

function MenuForm({ item, onDone }: { item?: MenuItem; onDone: () => void }) {
  const [msg, setMsg] = useState<{ error?: string; ok?: string }>({})
  const [pending, setPending] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const d = new FormData(form)
    const row = {
      name: String(d.get('name')).trim(),
      price: Number(d.get('price')),
      weight_g: Number(d.get('weight')),
    }
    setPending(true); setMsg({})
    const { error } = item
      ? await supabase.from('menu_items').update(row).eq('id', item.id)
      : await supabase.from('menu_items').insert({ ...row, active: true })
    setPending(false)
    if (error) return setMsg({ error: error.message })
    if (!item) form.reset()
    setMsg({ ok: item ? 'Item atualizado.' : 'Item adicionado.' })
    onDone()
  }

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1.4fr_.7fr_.7fr_auto] sm:items-end">
      <label><span className="field-label">Nome</span><input className="field-input" name="name" defaultValue={item?.name} placeholder="Acarajé" required /></label>
      <label><span className="field-label">Preço</span><input className="field-input" name="price" type="number" step="0.01" min="0" defaultValue={item?.price} placeholder="18,00" required /></label>
      <label><span className="field-label">Peso (g)</span><input className="field-input" name="weight" type="number" min="1" defaultValue={item?.weight_g} placeholder="250" required /></label>
      <button className={item ? 'btn-secondary min-h-12 justify-center' : 'btn-primary min-h-12 justify-center'} disabled={pending}>
        {pending ? 'Salvando...' : item ? 'Salvar' : 'Adicionar'}
      </button>
      {(msg.error || msg.ok) && <p className={`${msg.error ? 'alert-error' : 'alert-success'} sm:col-span-4`} role="status">{msg.error ?? msg.ok}</p>}
    </form>
  )
}

function ItemRow({ item, onChange }: { item: MenuItem; onChange: () => void }) {
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState<string>()

  async function toggle() {
    const { error } = await supabase.from('menu_items').update({ active: !item.active }).eq('id', item.id)
    if (error) setError(error.message); else onChange()
  }
  async function remove() {
    if (!confirm(`Excluir "${item.name}"?`)) return
    const { error } = await supabase.from('menu_items').delete().eq('id', item.id)
    if (error) setError(error.message); else onChange()
  }

  if (editing) {
    return (
      <div className="border-t border-[#eaded8] px-5 py-5 first:border-t-0">
        <MenuForm item={item} onDone={() => { setEditing(false); onChange() }} />
        <button className="mt-3 text-sm font-bold text-[#725f58] hover:text-[#351c18]" onClick={() => setEditing(false)} type="button">Cancelar edição</button>
      </div>
    )
  }
  return (
    <div className="grid gap-3 border-t border-[#eaded8] px-5 py-4 first:border-t-0 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center">
      <div>
        <p className="font-bold text-[#351c18]">{item.name} {!item.active && <span className="status-pill status-cancelado ml-1">Indisponível</span>}</p>
        <p className="mt-1 text-sm text-[#725f58]">{item.weight_g} g · {brl(item.price)}</p>
      </div>
      <button className="btn-secondary justify-center" onClick={toggle} type="button">{item.active ? 'Pausar' : 'Ativar'}</button>
      <button className="btn-secondary justify-center" onClick={() => setEditing(true)} type="button">Editar</button>
      <button className="btn-danger justify-center" onClick={remove} type="button">Excluir</button>
      {error && <p className="alert-error sm:col-span-4">{error}</p>}
    </div>
  )
}

export function AdminMenu({ items, onChange }: { items: MenuItem[]; onChange: () => void }) {
  return (
    <div className="space-y-6">
      <section className="panel p-5 sm:p-6">
        <p className="eyebrow">Cadastro rápido</p>
        <h2 className="mt-2 font-display text-2xl text-[#351c18]">Novo item do cardápio</h2>
        <div className="mt-5"><MenuForm onDone={onChange} /></div>
      </section>
      <section className="panel overflow-hidden">
        <div className="px-5 py-5">
          <p className="eyebrow">Itens</p>
          <h2 className="mt-2 font-display text-2xl text-[#351c18]">Cardápio da unidade</h2>
        </div>
        {items.length ? items.map((i) => <ItemRow key={i.id} item={i} onChange={onChange} />) : (
          <p className="border-t border-[#eaded8] px-5 py-8 text-[#725f58]">Nenhum item cadastrado.</p>
        )}
      </section>
    </div>
  )
}