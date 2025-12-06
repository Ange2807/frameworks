import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('#inicio')
  const displayName = (() => {
    if (!user?.name) return ''
    const trimmed = user.name.trim()
    return trimmed.length > 15 ? `${trimmed.slice(0, 15)}...` : trimmed
  })()

  useEffect(() => {
    const syncSection = () => {
      const currentHash = window.location.hash || '#inicio'
      setActiveSection(currentHash)
    }
    syncSection()
    window.addEventListener('hashchange', syncSection)
    return () => window.removeEventListener('hashchange', syncSection)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <Link to="/" className="logo-mark">
        <span>PP</span>
        <strong>Portafolio</strong>
      </Link>

      <nav className="nav-links">
        <a href="#inicio" className={activeSection === '#inicio' ? 'active' : ''} onClick={() => setActiveSection('#inicio')}>
          Inicio
        </a>
        <a href="#panel" className={activeSection === '#panel' ? 'active' : ''} onClick={() => setActiveSection('#panel')}>
          Panel
        </a>
        <a
          href="#proyectos"
          className={activeSection === '#proyectos' ? 'active' : ''}
          onClick={() => setActiveSection('#proyectos')}
        >
          Proyectos
        </a>
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-user">Hola, {displayName}</span>
            <button className="ghost-btn" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="ghost-btn">
              Iniciar sesión
            </Link>
            <Link to="/register" className="solid-btn">
              Registrarme
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

export default Navbar
