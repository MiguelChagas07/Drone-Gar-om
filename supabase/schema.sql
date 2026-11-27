-- AeroMesa · schema Supabase. Rode no SQL Editor do projeto.

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default '',
  unit text not null default '',
  role text not null default 'staff' check (role in ('staff','admin')),
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, name, unit)
  values (new.id,
          coalesce(new.raw_user_meta_data->>'name', ''),
          coalesce(new.raw_user_meta_data->>'unit', ''));
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin() returns boolean
language sql security definer stable set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create table public.menu_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  category text not null default 'Pratos',
  price numeric(10,2) not null check (price >= 0),
  weight integer not null check (weight > 0),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.drones (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  status text not null default 'disponivel' check (status in ('disponivel','em-uso','manutencao','desativado')),
  distance integer not null default 185,
  tray_weight integer not null default 0,
  battery integer not null default 100 check (battery between 0 and 100),
  tray_locked boolean not null default true,
  buzzer_active boolean not null default false
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique default ('AM-' || right((extract(epoch from now()) * 1000)::bigint::text, 6)),
  user_id uuid not null default auth.uid() references auth.users(id),
  table_number integer not null check (table_number between 1 and 999),
  status text not null default 'em-preparo' check (status in ('em-preparo','aguardando-drone','em-entrega','entregue','cancelado')),
  items jsonb not null default '[]',
  total numeric(10,2) not null default 0,
  created_at timestamptz not null default now()
);

-- Cria o pedido calculando preço no servidor (o cliente nunca define o total)
create or replace function public.create_order(p_table integer, p_menu_item uuid, p_quantity integer)
returns public.orders language plpgsql security definer set search_path = public as $$
declare m public.menu_items; o public.orders;
begin
  if auth.uid() is null then raise exception 'Faça login para enviar um pedido.'; end if;
  if p_quantity < 1 or p_quantity > 20 then raise exception 'A quantidade deve estar entre 1 e 20.'; end if;
  select * into m from public.menu_items where id = p_menu_item;
  if not found or not m.active then raise exception 'Este item não está disponível.'; end if;
  insert into public.orders (user_id, table_number, items, total)
  values (auth.uid(), p_table,
    jsonb_build_array(jsonb_build_object('menu_item_id', m.id, 'name', m.name, 'quantity', p_quantity,
                                         'unit_price', m.price, 'unit_weight', m.weight)),
    round(m.price * p_quantity, 2))
  returning * into o;
  return o;
end $$;

alter table public.profiles enable row level security;
alter table public.menu_items enable row level security;
alter table public.drones enable row level security;
alter table public.orders enable row level security;

create policy "profiles: próprio ou admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "menu: leitura pública dos ativos" on public.menu_items for select using (active or public.is_admin());
create policy "menu: admin escreve" on public.menu_items for all using (public.is_admin()) with check (public.is_admin());
create policy "drones: autenticados leem" on public.drones for select to authenticated using (true);
create policy "drones: admin escreve" on public.drones for all using (public.is_admin()) with check (public.is_admin());
create policy "orders: próprio ou admin" on public.orders for select using (user_id = auth.uid() or public.is_admin());
create policy "orders: admin atualiza" on public.orders for update using (public.is_admin()) with check (public.is_admin());
create policy "orders: admin exclui" on public.orders for delete using (public.is_admin());

-- Dados iniciais
insert into public.menu_items (name, description, category, price, weight) values
 ('Acarajé', 'Bolinho de feijão-fradinho com vatapá e camarão.', 'Pratos', 18.00, 250),
 ('Moqueca de peixe', 'Peixe fresco no leite de coco e dendê, com arroz.', 'Pratos', 62.00, 780),
 ('Feijoada individual', 'Feijão preto, carnes selecionadas, couve e farofa.', 'Pratos', 48.00, 700),
 ('Pão de queijo (6 un.)', 'Quentinhos, direto do forno.', 'Entradas', 16.00, 180),
 ('Brigadeiro gourmet', 'Chocolate belga com granulado crocante.', 'Sobremesas', 9.00, 60),
 ('Suco de caju', 'Natural, 400 ml.', 'Bebidas', 12.00, 420);
insert into public.drones (code, status, battery) values ('Aero 01','disponivel',86), ('Aero 02','disponivel',100), ('Aero 03','manutencao',42);

-- Para tornar alguém administrador (depois de criar a conta pelo site):
-- update public.profiles set role = 'admin' where id = (select id from auth.users where email = 'voce@exemplo.com');
