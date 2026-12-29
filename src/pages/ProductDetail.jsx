import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProduct } from '../api/products'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    setProduct(null)
    setError('')
    getProduct(id).then(setProduct).catch((e) => setError(e.message))
  }, [id])

  if (error) return <p role="alert">{error}</p>
  if (!product) return <p>Loading…</p>

  return (
    <article>
      {product.image_url && <img src={product.image_url} alt={product.name} />}
      <h1>{product.name}</h1>
      <p>₹{Number(product.price).toLocaleString('en-IN')}</p>
      <p>{product.description}</p>
      <p>{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
    </article>
  )
}
