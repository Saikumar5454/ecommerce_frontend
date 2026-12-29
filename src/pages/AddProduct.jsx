import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createProduct, uploadImage } from '../api/products'

export default function AddProduct() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const file = data.image
    delete data.image
    setSaving(true)
    setError('')
    try {
      if (file.size) data.image_key = await uploadImage(file)
      await createProduct({ ...data, stock: Number(data.stock) })
      navigate('/')
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add product</h1>
      <label>Name<input name="name" required maxLength={200} /></label>
      <label>Description<textarea name="description" /></label>
      <label>Price (₹)<input name="price" type="number" min="0.01" step="0.01" required /></label>
      <label>Stock<input name="stock" type="number" min="0" defaultValue="0" required /></label>
      <label>Image<input name="image" type="file" accept="image/jpeg,image/png,image/webp" /></label>
      {error && <p role="alert">{error}</p>}
      <button disabled={saving}>{saving ? 'Saving…' : 'Save product'}</button>
    </form>
  )
}
