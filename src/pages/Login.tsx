import { Link, useNavigate } from 'react-router-dom'
import { AuthForm } from '../components/AuthForm'
import { AuthLayout } from '../components/AuthLayout'
import { supabase } from '../lib/supabase'

export default function Login() {
  const navigate = useNavigate()
  return (
    <AuthLayout eyebrow="Acesso da equipe" title="Bem-vindo de volta." description="Entre para enviar pedidos e acompanhar as entregas da sua unidade.">
      <AuthForm
        submitLabel="Entrar" pendingLabel="Entrando..."
        fields={[
          { name: 'email', label: 'E-mail', type: 'email', placeholder: 'voce@restaurante.com', autoComplete: 'email' },
          { name: 'password', label: 'Senha', type: 'password', placeholder: '••••••••', autoComplete: 'current-password' },
        ]}
        onSubmit={async ({ email, password }) => {
          const { error } = await supabase.auth.signInWithPassword({ email, password })
          if (error) throw new Error(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message)
          navigate('/pedidos')
        }}
        extra={<p className="text-right text-sm"><Link className="font-bold text-[#a7232d] hover:underline" to="/redefinir-senha">Esqueci minha senha</Link></p>}
        footer={{ prompt: 'Ainda não tem conta?', label: 'Criar conta', to: '/cadastro' }}
      />
    </AuthLayout>
  )
}
