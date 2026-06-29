// src/services/noteService.ts
import type { Note } from '../types/note'

const STORAGE_KEY = 'notes'

export function getNotes(): Note[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return []
  return JSON.parse(raw) as Note[]
}

export function addNote(title: string, content: string): Note {
  const note: Note = {
    id: crypto.randomUUID(),
    title,
    content,
    createdAt: Date.now(),
  }
  const notes = getNotes()
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...notes, note]))
  return note
}

export function deleteNote(id: string): void {
  const notes = getNotes().filter((n) => n.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
}
