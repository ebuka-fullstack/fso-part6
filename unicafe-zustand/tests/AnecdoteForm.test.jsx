import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import AnecdoteForm from '../components/AnecdoteForm'

test('renders create button', () => {
  render(<AnecdoteForm />)

  const button = screen.getByText('create')

  expect(button).toBeDefined()
})