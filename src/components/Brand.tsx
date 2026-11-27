import { Link } from 'react-router-dom'

export function Brand() {
  return (
    <Link to="/" className="group inline-flex items-center gap-3" aria-label="AeroChef, página inicial">
      <span className="relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
        <img src="/aeromesa-logo.png" alt="" width={88} height={59} className="h-11 w-16 max-w-none object-contain" />
      </span>
      <span className="leading-none">
        <strong className="block font-display text-xl tracking-[-0.04em] text-[#361b18]">AeroChef</strong>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#a13a2e]">Serviço em movimento</span>
      </span>
    </Link>
  )
}