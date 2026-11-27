import { useNavigate } from 'react-router-dom'
import { AuthForm } from '../components/AuthForm'
import { AuthLayout } from '../components/AuthLayout'
import { useAuth } from '../lib/auth'
import { supabase } from '../lib/supabase'

export default function RedefinirSenha() {
  const { recovery } = useAuth()
  const navigate = useNavigate()

  if (recovery) {
    return (
      <AuthLayout eyebrow="Nova senha" title="Defina sua nova senha." description="Escolha uma senha com pelo menos 6 caracteres.">
        <AuthForm
          submitLabel="Salvar nova senha" pendingLabel="Salvando..."
          fields={[{ name: 'password', label: 'Nova senha', type: 'password', placeholder: '••••••••', autoComplete: 'new-password', minLength: 6 }]}
          onSubmit={async ({ password }) => {
            const { error } = await supabase.auth.updateUser({ password })
            if (error) throw new Error(error.message)
            navigate('/pedidos')
          }}
        />
      </AuthLayout>
    )
  }
  return (
    <AuthLayout eyebrow="Recuperar acesso" title="Redefinir senha." description="Informe seu e-mail e enviaremos um link para criar uma nova senha.">
      <AuthForm
        submitLabel="Enviar link" pendingLabel="Enviando..."
        fields={[{ name: 'email', label: 'E-mail', type: 'email', placeholder: 'voce@restaurante.com', autoComplete: 'email' }]}
        onSubmit={async ({ email }) => {
          const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/redefinir-senha` })
          if (error) throw new Error(error.message)
          return 'Se o e-mail estiver cadastrado, você receberá o link em instantes.'
        }}
        footer={{ prompt: 'Lembrou a senha?', label: 'Entrar', to: '/login' }}
      />
    </AuthLayout>
  )
}
