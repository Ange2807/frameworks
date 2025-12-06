import { useCallback } from 'react'
import { useLocalStorage } from './useLocalStorage'

const NOTES_KEY = 'portfolio-notes'

type NotesMap = Record<string, string>

export const useNote = (targetId: string) => {
  const [notes, setNotes] = useLocalStorage<NotesMap>(NOTES_KEY, {})
  const value = notes[targetId] ?? ''

  const update = useCallback(
    (text: string) => {
      setNotes({ ...notes, [targetId]: text })
    },
    [notes, setNotes, targetId],
  )

  const clear = useCallback(() => {
    const { [targetId]: _, ...rest } = notes
    setNotes(rest)
  }, [notes, setNotes, targetId])

  return { value, update, clear }
}
