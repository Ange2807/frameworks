import { useState } from 'react'
import type { FormEvent } from 'react'

type AuthFormProps = {
  mode: 'login' | 'register'
  onSubmit: (values: { name?: string; email: string; password: string }) => Promise<void>
  title: string
  subtitle: string
}

const AuthForm = ({ mode, onSubmit, title, subtitle }: AuthFormProps) => {
  const [formValues, setFormValues] = useState({ name: '', email: '', password: '' })
  const [feedback, setFeedback] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setFeedback(null)
    setIsLoading(true)
    try {
      await onSubmit(formValues)
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Ocurrió un error inesperado'
      setFeedback(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h2>{title}</h2>
      <p>{subtitle}</p>
      <form onSubmit={handleSubmit} className="auth-form">
        {mode === 'register' && (
          <label>
            Nombre completo
            <input
              type="text"
              value={formValues.name}
              onChange={(event) => setFormValues((prev) => ({ ...prev, name: event.target.value }))}
              required
            />
          </label>
        )}
        <label>
          Correo electrónico
          <input
            type="email"
            value={formValues.email}
            onChange={(event) => setFormValues((prev) => ({ ...prev, email: event.target.value }))}
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            minLength={4}
            value={formValues.password}
            onChange={(event) => setFormValues((prev) => ({ ...prev, password: event.target.value }))}
            required
          />
        </label>
        {feedback && <p className="form-feedback">{feedback}</p>}
        <button type="submit" className="solid-btn" disabled={isLoading}>
          {isLoading ? 'Procesando...' : mode === 'login' ? 'Ingresar' : 'Crear cuenta'}
        </button>
      </form>
    </div>
  )
}

export default AuthForm
