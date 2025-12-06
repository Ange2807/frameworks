import { useEffect, useState } from 'react'

const isBrowser = () => typeof window !== 'undefined'

export function useLocalStorage<T>(key: string, initialValue: T) {
  const readValue = () => {
    if (!isBrowser()) return initialValue
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch (error) {
      console.warn(`useLocalStorage: error leyendo la clave ${key}`, error)
      return initialValue
    }
  }

  const [storedValue, setStoredValue] = useState<T>(readValue)

  useEffect(() => {
    if (!isBrowser()) return
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue))
    } catch (error) {
      console.warn(`useLocalStorage: error escribiendo la clave ${key}`, error)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue] as const
}
