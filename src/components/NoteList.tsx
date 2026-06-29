// src/components/NoteList.tsx
import type { Note } from '../types/note'
import { NoteItem } from './NoteItem'

interface NoteListProps {
  notes: Note[]
  onDelete: (id: string) => void
}

export function NoteList({ notes, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return <p className="text-gray-500 text-center py-8">Aucune note pour l'instant.</p>
  }

  return (
    <div className="flex flex-col gap-3">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDelete} />
      ))}
    </div>
  )
}
