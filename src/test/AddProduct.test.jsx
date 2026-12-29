import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { expect, test, vi } from 'vitest'
import { createProduct, uploadImage } from '../api/products'
import AddProduct from '../pages/AddProduct'

vi.mock('../api/products')

async function fillAndSave() {
  const user = userEvent.setup()
  render(<MemoryRouter><AddProduct /></MemoryRouter>)
  await user.type(screen.getByLabelText('Name'), 'Mug')
  await user.type(screen.getByLabelText(/price/i), '199')
  await user.click(screen.getByRole('button', { name: 'Save product' }))
}

test('saves the entered details', async () => {
  createProduct.mockResolvedValue({ id: 1 })
  await fillAndSave()
  await waitFor(() =>
    expect(createProduct).toHaveBeenCalledWith({ name: 'Mug', description: '', price: '199', stock: 0 }),
  )
  expect(uploadImage).not.toHaveBeenCalled()
})

test('shows an error and lets the user retry', async () => {
  createProduct.mockRejectedValue(new Error('Request failed (500)'))
  await fillAndSave()
  expect(await screen.findByRole('alert')).toHaveTextContent('Request failed (500)')
  expect(screen.getByRole('button', { name: 'Save product' })).toBeEnabled()
})
