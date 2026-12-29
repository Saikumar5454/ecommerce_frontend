import { expect, test, vi } from 'vitest'
import { getProducts, uploadImage } from '../api/products'

const reply = (body, ok = true, status = 200) => ({ ok, status, json: async () => body })
const file = new File(['x'], 'mug.png', { type: 'image/png' })
const signed = { key: 'images/products/a.png', url: 'https://s3.example.com', fields: { policy: 'p' } }

test('calls the products endpoint', async () => {
  const fetch = vi.fn().mockResolvedValue(reply([]))
  vi.stubGlobal('fetch', fetch)
  await getProducts()
  expect(fetch).toHaveBeenCalledWith('/api/products', expect.anything())
})

test('passes on the server error message', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(reply({ detail: 'Product not found' }, false, 404)))
  await expect(getProducts()).rejects.toThrow('Product not found')
})

test('uploads to S3 and returns the image key', async () => {
  const fetch = vi.fn().mockResolvedValueOnce(reply(signed)).mockResolvedValueOnce(reply({}))
  vi.stubGlobal('fetch', fetch)
  await expect(uploadImage(file)).resolves.toBe(signed.key)
  const [url, options] = fetch.mock.calls[1]
  expect(url).toBe(signed.url)
  expect([...options.body.keys()]).toEqual(['policy', 'file'])
})

test('reports a failed S3 upload', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(reply(signed)).mockResolvedValueOnce(reply({}, false, 403)))
  await expect(uploadImage(file)).rejects.toThrow('Image upload failed')
})
