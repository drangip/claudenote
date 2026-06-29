// src/services/__tests__/noteService.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { getNotes, addNote, deleteNote } from '../noteService'

const STORAGE_KEY = 'notes'

beforeEach(() => {
  localStorage.clear()
})

describe('getNotes', () => {
  it('retourne un tableau vide quand localStorage est vide', () => {
    expect(getNotes()).toEqual([])
  })

  it('retourne les notes stockées', () => {
    const notes = [{ id: '1', title: 'Titre', content: 'Contenu', createdAt: 1000 }]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
    expect(getNotes()).toEqual(notes)
  })
})

describe('addNote', () => {
  it('ajoute une note et la retourne dans la liste', () => {
    addNote('Mon titre', 'Mon contenu')
    const notes = getNotes()
    expect(notes).toHaveLength(1)
    expect(notes[0].title).toBe('Mon titre')
    expect(notes[0].content).toBe('Mon contenu')
    expect(notes[0].id).toBeDefined()
    expect(notes[0].createdAt).toBeTypeOf('number')
  })

  it('ajoute plusieurs notes sans écraser les précédentes', () => {
    addNote('Note 1', 'Contenu 1')
    addNote('Note 2', 'Contenu 2')
    expect(getNotes()).toHaveLength(2)
  })
})

describe('deleteNote', () => {
  it('supprime la note avec l\'id donné', () => {
    addNote('À supprimer', 'Contenu')
    const [note] = getNotes()
    deleteNote(note.id)
    expect(getNotes()).toHaveLength(0)
  })

  it('ne supprime que la note ciblée', () => {
    addNote('Note 1', 'Contenu 1')
    addNote('Note 2', 'Contenu 2')
    const [note1] = getNotes()
    deleteNote(note1.id)
    const remaining = getNotes()
    expect(remaining).toHaveLength(1)
    expect(remaining[0].title).toBe('Note 2')
  })
})
