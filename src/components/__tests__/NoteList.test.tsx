// src/components/__tests__/NoteList.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NoteList } from '../NoteList'
import type { Note } from '../../types/note'

const notes: Note[] = [
  { id: '1', title: 'Première note', content: 'Contenu 1', createdAt: 1000 },
  { id: '2', title: 'Deuxième note', content: 'Contenu 2', createdAt: 2000 },
]

describe('NoteList', () => {
  it('affiche un message quand il n\'y a pas de notes', () => {
    render(<NoteList notes={[]} onDelete={vi.fn()} />)
    expect(screen.getByText('Aucune note pour l\'instant.')).toBeInTheDocument()
  })

  it('affiche toutes les notes de la liste', () => {
    render(<NoteList notes={notes} onDelete={vi.fn()} />)
    expect(screen.getByText('Première note')).toBeInTheDocument()
    expect(screen.getByText('Deuxième note')).toBeInTheDocument()
  })

  it('propage onDelete au bon item', () => {
    const onDelete = vi.fn()
    render(<NoteList notes={notes} onDelete={onDelete} />)
    const buttons = screen.getAllByRole('button', { name: 'Supprimer' })
    fireEvent.click(buttons[0])
    expect(onDelete).toHaveBeenCalledWith('1')
  })
})
