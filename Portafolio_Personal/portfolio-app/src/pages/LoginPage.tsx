import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../context/AuthContext'

const LoginPage = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirect = (location.state as { from?: string } | null)?.from ?? '/'

  const handleSubmit = async ({ email, password }: { email: string; password: string }) => {
    await login({ email, password })
    navigate(redirect, { replace: true })
  }

  return (
    <div className="auth-page">
      <AuthForm
        mode="login"
        title="Inicia sesión"
        subtitle="Accede al panel interactivo para explorar todos los componentes."
        onSubmit={handleSubmit}
      />
      <p className="auth-switch">
        ¿Aún no tienes cuenta? <Link to="/register">Crea una aquí</Link>
      </p>
    </div>
  )
}

export default LoginPage
