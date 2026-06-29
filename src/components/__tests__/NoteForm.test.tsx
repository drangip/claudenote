// src/components/__tests__/NoteForm.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NoteForm } from '../NoteForm'

describe('NoteForm', () => {
  it('affiche un champ titre et un champ contenu', () => {
    render(<NoteForm onAdd={vi.fn()} />)
    expect(screen.getByPlaceholderText('Titre')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Contenu')).toBeInTheDocument()
  })

  it('affiche un bouton Ajouter', () => {
    render(<NoteForm onAdd={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Ajouter' })).toBeInTheDocument()
  })

  it('appelle onAdd avec le titre et le contenu saisis', () => {
    const onAdd = vi.fn()
    render(<NoteForm onAdd={onAdd} />)
    fireEvent.change(screen.getByPlaceholderText('Titre'), { target: { value: 'Mon titre' } })
    fireEvent.change(screen.getByPlaceholderText('Contenu'), { target: { value: 'Mon contenu' } })
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))
    expect(onAdd).toHaveBeenCalledWith('Mon titre', 'Mon contenu')
  })

  it('vide les champs après soumission', () => {
    render(<NoteForm onAdd={vi.fn()} />)
    fireEvent.change(screen.getByPlaceholderText('Titre'), { target: { value: 'Mon titre' } })
    fireEvent.change(screen.getByPlaceholderText('Contenu'), { target: { value: 'Mon contenu' } })
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))
    expect(screen.getByPlaceholderText('Titre')).toHaveValue('')
    expect(screen.getByPlaceholderText('Contenu')).toHaveValue('')
  })

  it('n\'appelle pas onAdd si le titre est vide', () => {
    const onAdd = vi.fn()
    render(<NoteForm onAdd={onAdd} />)
    fireEvent.change(screen.getByPlaceholderText('Contenu'), { target: { value: 'Mon contenu' } })
    fireEvent.click(screen.getByRole('button', { name: 'Ajouter' }))
    expect(onAdd).not.toHaveBeenCalled()
  })
})
