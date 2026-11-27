import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)

export type Profile = { id: string; name: string; unit: string; role: string }
export type MenuItem = { id: string; name: string; price: number; weight_g: number; active: boolean }
export type Drone = {
  id: string; code: string; status: string; distance_cm: number; tray_weight_g: number
  battery_pct: number; tray_locked: boolean; buzzer_active: boolean
}
export type OrderStatus = string
export type OrderItem = { item_name: string; quantity: number; unit_price: number }
export type Order = {
  id: string; order_code: string; customer_id: string; table_number: number; status: OrderStatus
  drone_id: string | null; total: number; created_at: string; order_items: OrderItem[]
}

export const statusLabel: Record<string, string> = {
  'em-preparo': 'Em preparo',
  'aguardando-drone': 'Aguardando drone',
  'em-entrega': 'Em entrega',
  entregue: 'Entregue',
  cancelado: 'Cancelado',
}
export const labelOf = (s: string) => statusLabel[s] ?? s
export const brl = (n: number | string) => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })