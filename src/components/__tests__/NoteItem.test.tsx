// src/components/__tests__/NoteItem.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NoteItem } from '../NoteItem'
import type { Note } from '../../types/note'

const note: Note = {
  id: 'abc-123',
  title: 'Titre de test',
  content: 'Contenu de test',
  createdAt: 1700000000000,
}

describe('NoteItem', () => {
  it('affiche le titre de la note', () => {
    render(<NoteItem note={note} onDelete={vi.fn()} />)
    expect(screen.getByText('Titre de test')).toBeInTheDocument()
  })

  it('affiche le contenu de la note', () => {
    render(<NoteItem note={note} onDelete={vi.fn()} />)
    expect(screen.getByText('Contenu de test')).toBeInTheDocument()
  })

  it('affiche un bouton Supprimer', () => {
    render(<NoteItem note={note} onDelete={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Supprimer' })).toBeInTheDocument()
  })

  it('appelle onDelete avec l\'id de la note lors du clic sur Supprimer', () => {
    const onDelete = vi.fn()
    render(<NoteItem note={note} onDelete={onDelete} />)
    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }))
    expect(onDelete).toHaveBeenCalledWith('abc-123')
  })
})
