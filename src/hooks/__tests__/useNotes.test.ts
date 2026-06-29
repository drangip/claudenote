// src/hooks/__tests__/useNotes.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useNotes } from '../useNotes'

beforeEach(() => {
  localStorage.clear()
})

describe('useNotes', () => {
  it('retourne une liste vide au démarrage', () => {
    const { result } = renderHook(() => useNotes())
    expect(result.current.notes).toEqual([])
  })

  it('addNote ajoute une note à la liste', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      result.current.addNote('Titre', 'Contenu')
    })
    expect(result.current.notes).toHaveLength(1)
    expect(result.current.notes[0].title).toBe('Titre')
  })

  it('deleteNote supprime la note ciblée', () => {
    const { result } = renderHook(() => useNotes())
    act(() => {
      result.current.addNote('À supprimer', 'Contenu')
    })
    const id = result.current.notes[0].id
    act(() => {
      result.current.deleteNote(id)
    })
    expect(result.current.notes).toHaveLength(0)
  })
})
