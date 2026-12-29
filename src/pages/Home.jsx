import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../api/products'

export default function Home() {
  const [products, setProducts] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getProducts().then(setProducts).catch((e) => setError(e.message))
  }, [])

  if (error) return <p role="alert">Could not load products: {error}</p>
  if (!products) return <p>Loading products…</p>
  if (!products.length) return <p>No products yet. Add your first one.</p>

  return (
    <div className="grid">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  )
}
