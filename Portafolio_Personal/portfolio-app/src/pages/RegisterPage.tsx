import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import { useAuth } from '../context/AuthContext'

const RegisterPage = () => {
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async ({ name, email, password }: { name?: string; email: string; password: string }) => {
    await register({ name: name ?? '', email, password })
    navigate('/')
  }

  return (
    <div className="auth-page">
      <AuthForm
        mode="register"
        title="Crea tu cuenta"
        subtitle="Registra tu perfil para guardar sesiones y acceder al dashboard."
        onSubmit={handleSubmit}
      />
      <p className="auth-switch">
        ¿Ya tienes usuario? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  )
}

export default RegisterPage
