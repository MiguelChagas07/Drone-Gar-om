import type { ReactNode } from 'react'
import { Brand } from './Brand'

export function AuthLayout({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-[#fffaf5] lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden min-h-screen overflow-hidden bg-[#351c18] lg:block">
        <img src="/aeromesa-drone.png" alt="Drone AeroMesa transportando uma refeição em um restaurante" className="absolute inset-0 h-full w-full object-cover opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#351c18] via-[#351c18]/25 to-transparent" />
        <div className="absolute inset-x-12 bottom-12 max-w-lg text-white">
          <p className="eyebrow text-[#ffb146]">Tecnologia que serve</p>
          <p className="mt-4 font-display text-4xl leading-tight tracking-[-0.04em]">Mais atenção às pessoas. Menos tempo no transporte.</p>
        </div>
      </section>
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
        <div className="w-full max-w-md">
          <Brand />
          <p className="eyebrow mt-14">{eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl leading-tight tracking-[-0.04em] text-[#351c18]">{title}</h1>
          <p className="mt-3 leading-7 text-[#725f58]">{description}</p>
          {children}
        </div>
      </section>
    </main>
  )
}
