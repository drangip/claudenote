// src/hooks/useNotes.ts
import { useState } from 'react'
import type { Note } from '../types/note'
import {
  getNotes,
  addNote as serviceAddNote,
  deleteNote as serviceDeleteNote,
} from '../services/noteService'

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => getNotes())

  function addNote(title: string, content: string): void {
    serviceAddNote(title, content)
    setNotes(getNotes())
  }

  function deleteNote(id: string): void {
    serviceDeleteNote(id)
    setNotes(getNotes())
  }

  return { notes, addNote, deleteNote }
}
