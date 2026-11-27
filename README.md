# AeroChef · React + Vite + Supabase

1. `npm install`
2. No Supabase → SQL Editor, rode `supabase/schema.sql` (tabelas, RLS, função `create_order` e dados iniciais).
3. Em Authentication → URL Configuration, adicione `http://localhost:5173` (e o domínio de produção) como Redirect URL.
4. `.env` já contém a URL e a chave publishable do projeto. `npm run dev`.
5. Crie uma conta pelo site e promova-a a admin com o SQL comentado no final do `schema.sql`.

Rotas: `/`, `/como-funciona`, `/tecnologia`, `/cardapio`, `/planos`, `/sobre`, `/faq`, `/contato`, `/login`, `/cadastro`, `/redefinir-senha`, `/pedidos`, `/frota`, `/administrador`, `/administrador/pedidos`.
