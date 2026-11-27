import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

type Field = { name: string; label: string; type?: string; placeholder: string; autoComplete?: string; minLength?: number }

export function AuthForm({ fields, submitLabel, pendingLabel, onSubmit, footer, extra }: {
  fields: Field[]
  submitLabel: string
  pendingLabel: string
  onSubmit: (values: Record<string, string>) => Promise<string | void>
  footer?: { prompt: string; label: string; to: string }
  extra?: React.ReactNode
}) {
  const [error, setError] = useState<string>()
  const [success, setSuccess] = useState<string>()
  const [pending, setPending] = useState(false)

  async function handle(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setPending(true); setError(undefined); setSuccess(undefined)
    try {
      const msg = await onSubmit(values)
      if (msg) setSuccess(msg)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Algo deu errado.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={handle} className="mt-8 space-y-5">
      {fields.map((f) => (
        <label className="block" key={f.name}>
          <span className="field-label">{f.label}</span>
          <input className="field-input" name={f.name} type={f.type ?? 'text'} placeholder={f.placeholder} autoComplete={f.autoComplete} minLength={f.minLength} required />
        </label>
      ))}
      {extra}
      {error && <p className="alert-error" role="alert">{error}</p>}
      {success && <p className="alert-success" role="status">{success}</p>}
      <button className="btn-primary min-h-12 w-full justify-center" type="submit" disabled={pending}>{pending ? pendingLabel : submitLabel}</button>
      {footer && (
        <p className="text-center text-sm text-[#725f58]">
          {footer.prompt} <Link className="font-bold text-[#a7232d] hover:underline" to={footer.to}>{footer.label}</Link>
        </p>
      )}
    </form>
  )
}
