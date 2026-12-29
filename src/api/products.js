import { request } from './client'

export const getProducts = () => request('/products')
export const getProduct = (id) => request(`/products/${id}`)
export const createProduct = (data) =>
  request('/products', { method: 'POST', body: JSON.stringify(data) })

export async function uploadImage(file) {
  const { key, url, fields } = await request('/products/upload-url', {
    method: 'POST',
    body: JSON.stringify({ content_type: file.type }),
  })
  const form = new FormData()
  Object.entries(fields).forEach(([name, value]) => form.append(name, value))
  form.append('file', file) // must be the last field for S3
  const res = await fetch(url, { method: 'POST', body: form })
  if (!res.ok) throw new Error('Image upload failed. Use an image under 5 MB.')
  return key
}
