import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { expect, test } from 'vitest'
import ProductCard from '../components/ProductCard'

const product = { id: 1, name: 'Mug', price: '199.00', image_url: null }
const show = (p) => render(<MemoryRouter><ProductCard product={p} /></MemoryRouter>)

test('shows name, price, link and image fallback', () => {
  show(product)
  expect(screen.getByText('Mug')).toBeInTheDocument()
  expect(screen.getByText('₹199')).toBeInTheDocument()
  expect(screen.getByText('No image')).toBeInTheDocument()
  expect(screen.getByRole('link')).toHaveAttribute('href', '/products/1')
})

test('shows the product image when there is one', () => {
  show({ ...product, image_url: 'https://example.com/mug.png' })
  expect(screen.getByRole('img', { name: 'Mug' })).toHaveAttribute('src', 'https://example.com/mug.png')
})
