import { useNavigate } from 'react-router-dom'
import { AuthForm } from '../components/AuthForm'
import { AuthLayout } from '../components/AuthLayout'
import { supabase } from '../lib/supabase'

export default function Cadastro() {
  const navigate = useNavigate()
  return (
    <AuthLayout eyebrow="Comece agora" title="Crie sua conta." description="Cadastre sua unidade e comece a enviar pedidos aos drones.">
      <AuthForm
        submitLabel="Criar conta" pendingLabel="Criando conta..."
        fields={[
          { name: 'name', label: 'Seu nome', placeholder: 'Maria Souza', autoComplete: 'name' },
          { name: 'unit', label: 'Unidade', placeholder: 'Restaurante Mar & Terra', autoComplete: 'organization' },
          { name: 'email', label: 'E-mail', type: 'email', placeholder: 'voce@restaurante.com', autoComplete: 'email' },
          { name: 'password', label: 'Senha', type: 'password', placeholder: 'Mínimo de 6 caracteres', autoComplete: 'new-password', minLength: 6 },
        ]}
        onSubmit={async ({ name, unit, email, password }) => {
          const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name, unit } } })
          if (error) throw new Error(error.message)
          if (data.session) { navigate('/pedidos'); return }
          return 'Conta criada! Confirme seu e-mail pelo link que enviamos para poder entrar.'
        }}
        footer={{ prompt: 'Já tem conta?', label: 'Entrar', to: '/login' }}
      />
    </AuthLayout>
  )
}
