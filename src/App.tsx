import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Protected } from './components/Protected'
import { SiteLayout } from './components/SiteLayout'
import Home from './pages/Home'
import ComoFunciona from './pages/ComoFunciona'
import Tecnologia from './pages/Tecnologia'
import Cardapio from './pages/Cardapio'
import Planos from './pages/Planos'
import Sobre from './pages/Sobre'
import Faq from './pages/Faq'
import Contato from './pages/Contato'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import RedefinirSenha from './pages/RedefinirSenha'
import Pedidos from './pages/Pedidos'
import Frota from './pages/Frota'
import Administrador from './pages/Administrador'
import AdminPedidos from './pages/AdminPedidos'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="como-funciona" element={<ComoFunciona />} />
          <Route path="tecnologia" element={<Tecnologia />} />
          <Route path="cardapio" element={<Cardapio />} />
          <Route path="planos" element={<Planos />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contato" element={<Contato />} />
          <Route path="pedidos" element={<Protected><Pedidos /></Protected>} />
          <Route path="frota" element={<Protected><Frota /></Protected>} />
          <Route path="administrador" element={<Protected admin><Administrador /></Protected>} />
          <Route path="administrador/pedidos" element={<Protected admin><AdminPedidos /></Protected>} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
