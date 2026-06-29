import { useNotes } from './hooks/useNotes'
import { NoteForm } from './components/NoteForm'
import { NoteList } from './components/NoteList'

function App() {
  const { notes, addNote, deleteNote } = useNotes()

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Notes App</h1>
      <div className="max-w-xl mx-auto flex flex-col gap-6">
        <NoteForm onAdd={addNote} />
        <NoteList notes={notes} onDelete={deleteNote} />
      </div>
    </div>
  )
}

export default App