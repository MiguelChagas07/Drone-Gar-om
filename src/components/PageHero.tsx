import type { ReactNode } from 'react'

export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="border-b border-[#eaded8] px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.05em] text-[#351c18] sm:text-5xl lg:text-6xl">{title}</h1>
        {children && <p className="mt-6 max-w-2xl text-lg leading-8 text-[#725f58]">{children}</p>}
      </div>
    </section>
  )
}

export function CtaBand() {
  return (
    <section className="bg-[#351c18] px-5 py-20 text-center text-white lg:px-8">
      <h2 className="mx-auto max-w-2xl font-display text-4xl tracking-[-0.045em]">Pronto para levar o AeroMesa à sua unidade?</h2>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a className="btn-primary min-h-12 justify-center" href="/cadastro">Criar conta gratuita</a>
        <a className="btn-secondary min-h-12 justify-center" href="/contato">Falar com a equipe</a>
      </div>
    </section>
  )
}
