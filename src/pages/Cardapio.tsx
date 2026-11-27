import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { useAuth } from '../lib/auth'
import { brl, supabase, type MenuItem } from '../lib/supabase'
import { useQuery } from '../lib/useQuery'

export default function Cardapio() {
  const { session } = useAuth()
  const { data, error, loading } = useQuery(async () => {
    const { data, error } = await supabase.from('menu_items').select('*').eq('active', true).order('name')
    if (error) throw error
    return data as MenuItem[]
  })
  const items = data ?? []

  return (
    <>
      <PageHero eyebrow="Cardápio" title="O que o AeroMesa leva à sua mesa.">Itens cadastrados pela unidade, com o peso usado pela célula de carga para validar cada entrega.</PageHero>
      <section className="px-5 py-14 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {error && <p className="alert-error">{error}</p>}
          {loading && <p className="text-[#725f58]">Carregando cardápio...</p>}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((i) => (
              <article key={i.id} className="panel flex flex-col p-6">
                <h2 className="font-display text-2xl">{i.name}</h2>
                <div className="mt-5 flex items-center justify-between border-t border-[#eaded8] pt-4">
                  <span className="font-display text-2xl text-[#a7232d]">{brl(i.price)}</span>
                  <span className="text-sm font-semibold text-[#8b756c]">{i.weight_g} g</span>
                </div>
              </article>
            ))}
          </div>
          {!loading && !error && items.length === 0 && <p className="text-[#725f58]">Nenhum item disponível.</p>}
          <div className="mt-12">
            <Link className="btn-primary" to={session ? '/pedidos' : '/cadastro'}>{session ? 'Fazer um pedido' : 'Criar conta para pedir'}</Link>
          </div>
        </div>
      </section>
    </>
  )
}