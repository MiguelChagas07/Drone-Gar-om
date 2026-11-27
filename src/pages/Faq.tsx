import { PageHero } from '../components/PageHero'

const faqs = [
  ['O drone é seguro dentro do salão?', 'Sim. O sensor ultrassônico pausa o deslocamento ao detectar obstáculos e a rota é monitorada em tempo real.'],
  ['O que acontece se o peso do prato não bater?', 'A célula de carga compara o peso lido com o esperado do cardápio. Se divergir, a bandeja não é liberada para o voo.'],
  ['Preciso instalar algum equipamento?', 'Instalamos uma base de carga e definimos as rotas durante a implantação. A equipe é treinada no mesmo dia.'],
  ['Quantos drones posso ter?', 'Depende do plano: de 1 drone no Essencial a frota ilimitada na Rede.'],
  ['Como crio o cardápio?', 'Usuários administradores cadastram, editam e pausam itens na área Administrador.'],
  ['Como me torno administrador?', 'A conta é criada normalmente; o perfil de administrador é atribuído pela equipe responsável pela unidade.'],
  ['Esqueci minha senha. E agora?', 'Use "Redefinir senha" na tela de login. Enviamos um link para o e-mail cadastrado.'],
]

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Perguntas frequentes." />
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="panel group p-6 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">{q}<span className="text-xl text-[#a7232d] transition group-open:rotate-45">+</span></summary>
              <p className="mt-4 leading-7 text-[#725f58]">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
