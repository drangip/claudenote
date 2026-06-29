// src/components/NoteForm.tsx
import { useState } from 'react'

interface NoteFormProps {
  onAdd: (title: string, content: string) => void
}

export function NoteForm({ onAdd }: NoteFormProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  function handleSubmit() {
    if (!title.trim()) return
    onAdd(title, content)
    setTitle('')
    setContent('')
  }

  return (
    <div className="flex flex-col gap-2 p-4 bg-white rounded-lg shadow">
      <input
        type="text"
        placeholder="Titre"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <textarea
        placeholder="Contenu"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
        rows={3}
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
      >
        Ajouter
      </button>
    </div>
  )
}
