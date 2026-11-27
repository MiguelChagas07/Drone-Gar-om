import { useSyncExternalStore } from 'react'

/* ------------------------------------------------------------------ *
 * Camada de dados local (localStorage). Substitui o backend Payload.  *
 * Apenas para demonstração: senhas ficam em texto no navegador.       *
 * ------------------------------------------------------------------ */

export type Role = 'admin' | 'cliente'
export type User = { id: string; name: string; email: string; password: string; unit: string; role: Role }
export type MenuItem = {
  id: string
  name: string
  description: string
  category: string
  price: number
  weight: number
  active: boolean
}
export type OrderStatus = 'em-preparo' | 'aguardando-drone' | 'em-entrega' | 'entregue' | 'cancelado'
export type OrderLine = { menuItemId: string; name: string; unitPrice: number; unitWeight: number; quantity: number }
export type Order = {
  id: string
  orderCode: string
  customerId: string
  table: number
  items: OrderLine[]
  total: number
  weight: number
  status: OrderStatus
  droneId?: string
  createdAt: string
}
export type DroneStatus = 'disponivel' | 'em-uso' | 'manutencao' | 'desativado'
export type Drone = {
  id: string
  code: string
  status: DroneStatus
  battery: number
  distance: number
  trayWeight: number
  trayLocked: boolean
  buzzerActive: boolean
}
type DB = { users: User[]; menu: MenuItem[]; orders: Order[]; drones: Drone[]; session: string | null }

export const MAX_TRAY_WEIGHT = 1200
export const statusLabel: Record<OrderStatus, string> = {
  'em-preparo': 'Em preparo',
  'aguardando-drone': 'Aguardando drone',
  'em-entrega': 'Em entrega',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}
export const droneStatusLabel: Record<DroneStatus, string> = {
  disponivel: 'Disponível',
  'em-uso': 'Em uso',
  manutencao: 'Em manutenção',
  desativado: 'Desativado',
}
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

const KEY = 'aeromesa-db-v1'
const uid = () => Math.random().toString(36).slice(2, 10)

const m = (id: string, name: string, category: string, price: number, weight: number, description: string): MenuItem => ({
  id, name, category, price, weight, description, active: true,
})

function seed(): DB {
  return {
    session: null,
    users: [
      { id: 'u-admin', name: 'Gerente AeroMesa', email: 'admin@aeromesa.com', password: 'admin1234', unit: 'Unidade Centro', role: 'admin' },
      { id: 'u-demo', name: 'Marina Souza', email: 'demo@aeromesa.com', password: 'demo1234', unit: 'Unidade Centro', role: 'cliente' },
    ],
    menu: [
      m('m1', 'Hambúrguer artesanal', 'Pratos', 38.9, 420, 'Blend 180 g, queijo prato, cebola caramelizada e fritas.'),
      m('m2', 'Risoto de cogumelos', 'Pratos', 46, 380, 'Arroz arbóreo, mix de cogumelos frescos e parmesão.'),
      m('m3', 'Salada Caesar com frango', 'Pratos', 34.5, 320, 'Alface americana, frango grelhado, croutons e molho Caesar.'),
      m('m4', 'Pizza individual margherita', 'Pratos', 42, 450, 'Molho de tomate italiano, muçarela de búfala e manjericão.'),
      m('m5', 'Suco de laranja', 'Bebidas', 12, 350, 'Laranja espremida na hora, 300 ml.'),
      m('m6', 'Água com gás', 'Bebidas', 7, 330, 'Garrafa de 300 ml.'),
      m('m7', 'Limonada suíça', 'Bebidas', 14, 360, 'Limão, leite condensado e gelo, 300 ml.'),
      m('m8', 'Petit gâteau', 'Sobremesas', 24, 220, 'Bolo quente de chocolate com sorvete de baunilha.'),
      m('m9', 'Café espresso', 'Sobremesas', 8, 120, 'Dose simples com grãos selecionados.'),
    ],
    drones: [
      { id: 'd1', code: 'Aero 01', status: 'disponivel', battery: 86, distance: 185, trayWeight: 0, trayLocked: true, buzzerActive: false },
      { id: 'd2', code: 'Aero 02', status: 'disponivel', battery: 100, distance: 210, trayWeight: 0, trayLocked: true, buzzerActive: false },
      { id: 'd3', code: 'Aero 03', status: 'manutencao', battery: 34, distance: 0, trayWeight: 0, trayLocked: false, buzzerActive: false },
    ],
    orders: [],
  }
}

function load(): DB {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as DB
  } catch { /* ignora */ }
  return seed()
}

let db: DB = load()
const listeners = new Set<() => void>()

function commit(next: DB) {
  db = next
  try { localStorage.setItem(KEY, JSON.stringify(db)) } catch { /* ignora */ }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => { listeners.delete(l) }
}
const getSnapshot = () => db

// sincroniza entre abas
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { db = load(); listeners.forEach((l) => l()) }
  })
}

export const useDB = () => useSyncExternalStore(subscribe, getSnapshot)

export function useCurrentUser(): User | null {
  const s = useDB()
  return s.users.find((u) => u.id === s.session) ?? null
}

/* ------------------------------ Auth ------------------------------ */
export type Result = { ok: true; message?: string } | { ok: false; error: string }

export function login(email: string, password: string): Result & { user?: User } {
  const user = db.users.find((u) => u.email === email.trim().toLowerCase() && u.password === password)
  if (!user) return { ok: false, error: 'E-mail ou senha inválidos.' }
  commit({ ...db, session: user.id })
  return { ok: true, user }
}

export function register(data: { name: string; email: string; password: string; unit: string }): Result {
  const email = data.email.trim().toLowerCase()
  if (!data.name.trim() || !email || !data.password || !data.unit.trim()) return { ok: false, error: 'Preencha todos os campos.' }
  if (data.password.length < 8) return { ok: false, error: 'A senha deve ter pelo menos 8 caracteres.' }
  if (db.users.some((u) => u.email === email)) return { ok: false, error: 'Este e-mail já está cadastrado.' }
  const user: User = { id: uid(), name: data.name.trim(), email, password: data.password, unit: data.unit.trim(), role: 'cliente' }
  commit({ ...db, users: [...db.users, user], session: user.id })
  return { ok: true }
}

export function logout() {
  commit({ ...db, session: null })
}

export function requestPasswordReset(email: string): Result {
  const e = email.trim().toLowerCase()
  if (!e) return { ok: false, error: 'Informe o e-mail cadastrado.' }
  if (!db.users.some((u) => u.email === e)) return { ok: false, error: 'E-mail não encontrado.' }
  return { ok: true, message: 'Instruções de redefinição enviadas para o seu e-mail.' }
}

/* ------------------------------ Pedidos ------------------------------ */
export function createOrder(table: number, lines: { menuItemId: string; quantity: number }[]): Result {
  const user = db.users.find((u) => u.id === db.session)
  if (!user) return { ok: false, error: 'Faça login para enviar um pedido.' }
  if (!Number.isInteger(table) || table < 1 || table > 999) return { ok: false, error: 'Informe uma mesa entre 1 e 999.' }
  if (!lines.length) return { ok: false, error: 'Adicione ao menos um item.' }

  const items: OrderLine[] = []
  for (const l of lines) {
    const mi = db.menu.find((x) => x.id === l.menuItemId)
    if (!mi || !mi.active) return { ok: false, error: 'Um dos itens não está disponível.' }
    if (!Number.isInteger(l.quantity) || l.quantity < 1 || l.quantity > 20) return { ok: false, error: 'A quantidade deve estar entre 1 e 20.' }
    items.push({ menuItemId: mi.id, name: mi.name, unitPrice: mi.price, unitWeight: mi.weight, quantity: l.quantity })
  }
  const weight = items.reduce((s, i) => s + i.unitWeight * i.quantity, 0)
  if (weight > MAX_TRAY_WEIGHT) return { ok: false, error: `Carga de ${weight} g excede o limite da bandeja (${MAX_TRAY_WEIGHT} g). Divida em dois pedidos.` }
  const total = Math.round(items.reduce((s, i) => s + i.unitPrice * i.quantity, 0) * 100) / 100

  const order: Order = {
    id: uid(),
    orderCode: `AM-${Date.now().toString().slice(-6)}`,
    customerId: user.id,
    table,
    items,
    total,
    weight,
    status: 'em-preparo',
    createdAt: new Date().toISOString(),
  }
  commit({ ...db, orders: [order, ...db.orders] })
  return { ok: true, message: `Pedido ${order.orderCode} enviado para a cozinha.` }
}

export function setOrderStatus(orderId: string, status: OrderStatus) {
  const order = db.orders.find((o) => o.id === orderId)
  if (!order) return
  let drones = db.drones
  let droneId = order.droneId

  const release = () => {
    if (droneId) drones = drones.map((d) => (d.id === droneId ? { ...d, status: 'disponivel', trayWeight: 0, trayLocked: true, buzzerActive: false } : d))
  }

  if (status === 'em-entrega') {
    if (!droneId) {
      const free = drones.find((d) => d.status === 'disponivel')
      if (!free) return // sem drone livre
      droneId = free.id
    }
    drones = drones.map((d) => (d.id === droneId ? { ...d, status: 'em-uso', trayWeight: order.weight, trayLocked: true } : d))
  } else if (status === 'entregue') {
    drones = drones.map((d) => (d.id === droneId ? { ...d, buzzerActive: true } : d))
    setTimeout(() => commit({ ...db, drones: db.drones.map((d) => (d.id === order.droneId ? { ...d, buzzerActive: false } : d)) }), 2500)
    release()
  } else if (status === 'cancelado') {
    release()
    droneId = undefined
  } else if (status === 'em-preparo' || status === 'aguardando-drone') {
    release()
    droneId = undefined
  }
  commit({ ...db, drones, orders: db.orders.map((o) => (o.id === orderId ? { ...o, status, droneId } : o)) })
}

export function hasFreeDrone() {
  return db.drones.some((d) => d.status === 'disponivel')
}

/* ------------------------------ Cardápio ------------------------------ */
export function saveMenuItem(item: Omit<MenuItem, 'id'> & { id?: string }): Result {
  if (!item.name.trim()) return { ok: false, error: 'Informe o nome do item.' }
  if (!(item.price >= 0)) return { ok: false, error: 'Preço inválido.' }
  if (!(item.weight >= 1)) return { ok: false, error: 'Peso inválido.' }
  if (item.id) {
    commit({ ...db, menu: db.menu.map((x) => (x.id === item.id ? ({ ...item, id: item.id } as MenuItem) : x)) })
  } else {
    commit({ ...db, menu: [...db.menu, { ...item, id: uid() }] })
  }
  return { ok: true }
}
export function removeMenuItem(id: string) {
  commit({ ...db, menu: db.menu.filter((x) => x.id !== id) })
}

/* ------------------------------ Frota ------------------------------ */
export function setDroneStatus(id: string, status: DroneStatus) {
  commit({ ...db, drones: db.drones.map((d) => (d.id === id ? { ...d, status } : d)) })
}

/** Pequena oscilação de telemetria para dar vida ao painel. */
export function tickTelemetry() {
  commit({
    ...db,
    drones: db.drones.map((d) => {
      if (d.status === 'manutencao' || d.status === 'desativado') return d
      const jitter = (n: number, r: number) => Math.round(n + (Math.random() - 0.5) * r)
      return {
        ...d,
        distance: Math.max(40, Math.min(300, jitter(d.distance, 12))),
        battery: d.status === 'em-uso' && Math.random() < 0.15 ? Math.max(5, d.battery - 1) : d.battery,
      }
    }),
  })
}

export function resetDemo() {
  commit(seed())
}
