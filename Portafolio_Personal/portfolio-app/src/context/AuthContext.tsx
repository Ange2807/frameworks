import { createContext, useCallback, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import type { AuthUser } from '../types/portfolio'

const USERS_KEY = 'portfolio-users'
const SESSION_KEY = 'portfolio-session'

type StoredUser = {
  name: string
  email: string
  password: string
  createdAt: string
}

type RegisterPayload = {
  name: string
  email: string
  password: string
}

type LoginPayload = {
  email: string
  password: string
}

type AuthContextValue = {
  user: AuthUser | null
  usersCount: number
  register: (payload: RegisterPayload) => Promise<void>
  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useLocalStorage<StoredUser[]>(USERS_KEY, [])
  const [session, setSession] = useLocalStorage<AuthUser | null>(SESSION_KEY, null)

  const register = useCallback(async ({ name, email, password }: RegisterPayload) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (!name.trim()) throw new Error('El nombre es obligatorio')
    const userAlreadyExists = users.some((user) => user.email === normalizedEmail)
    if (userAlreadyExists) throw new Error('Ya existe una cuenta con este correo')

    const next: StoredUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    }
    setUsers([...users, next])
    setSession({ name: next.name, email: next.email })
  }, [setSession, setUsers, users])

  const login = useCallback(async ({ email, password }: LoginPayload) => {
    const normalizedEmail = email.trim().toLowerCase()
    const match = users.find((user) => user.email === normalizedEmail && user.password === password)
    if (!match) throw new Error('Credenciales inválidas')
    setSession({ name: match.name, email: match.email })
  }, [setSession, users])

  const logout = useCallback(() => setSession(null), [setSession])

  const value = useMemo(
    () => ({
      user: session,
      usersCount: users.length,
      register,
      login,
      logout,
    }),
    [login, logout, register, session, users.length],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth debe utilizarse dentro de un AuthProvider')
  return context
}
