import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import { getProducts } from '../api/products'
import Home from '../pages/Home'

vi.mock('../api/products')
const show = () => render(<MemoryRouter><Home /></MemoryRouter>)

test('lists products from the API', async () => {
  getProducts.mockResolvedValue([{ id: 1, name: 'Mug', price: '199.00' }])
  show()
  expect(await screen.findByText('Mug')).toBeInTheDocument()
})

test('shows the empty message', async () => {
  getProducts.mockResolvedValue([])
  show()
  expect(await screen.findByText(/no products yet/i)).toBeInTheDocument()
})

test('shows an error when the API is down', async () => {
  getProducts.mockRejectedValue(new Error('Failed to fetch'))
  show()
  expect(await screen.findByRole('alert')).toHaveTextContent('Failed to fetch')
})
