// src/components/NoteItem.tsx
import type { Note } from '../types/note'

interface NoteItemProps {
  note: Note
  onDelete: (id: string) => void
}

export function NoteItem({ note, onDelete }: NoteItemProps) {
  return (
    <div className="flex flex-col gap-1 p-4 bg-white rounded-lg shadow">
      <div className="flex justify-between items-start">
        <h2 className="text-lg font-semibold text-gray-800">{note.title}</h2>
        <button
          onClick={() => onDelete(note.id)}
          className="text-red-500 hover:text-red-700 text-sm px-2 py-1 rounded hover:bg-red-50 transition-colors"
        >
          Supprimer
        </button>
      </div>
      <p className="text-gray-600">{note.content}</p>
    </div>
  )
}
