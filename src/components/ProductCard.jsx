import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="card">
      {product.image_url ? <img src={product.image_url} alt={product.name} /> : <div className="noimg">No image</div>}
      <h3>{product.name}</h3>
      <p>₹{Number(product.price).toLocaleString('en-IN')}</p>
    </Link>
  )
}
