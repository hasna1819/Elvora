/**
 * Admin Dashboard – manage products and orders (admin only)
 */
import { useState, useEffect } from 'react'
import { Plus, Pencil, Trash2, Package } from 'lucide-react'
import { productsAPI, ordersAPI } from '../services/api'
import { useToast } from '../context/ToastContext'
import { SUMMER_CATEGORIES, WINTER_CATEGORIES } from '../constants/categories'
import Loader from '../components/common/Loader'

export default function AdminDashboard() {
  const [tab, setTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const { showToast } = useToast()

  const emptyForm = {
    name: '',
    description: '',
    price: '',
    category: '',
    season: 'summer',
    image: '',
    stock: '',
    featured: false,
    isNewArrival: false,
  }
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    fetchData()
  }, [tab])

  const fetchData = async () => {
    setLoading(true)
    try {
      if (tab === 'products') {
        const { data } = await productsAPI.getAll()
        setProducts(data.products)
      } else {
        const { data } = await ordersAPI.getAll()
        setOrders(data.orders)
      }
    } catch {
      showToast('Failed to load data', 'error')
    } finally {
      setLoading(false)
    }
  }

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const formData = new FormData()
    formData.append('image', file)
    try {
      const { data } = await productsAPI.uploadImage(formData)
      setForm((prev) => ({ ...prev, image: data.imageUrl }))
      showToast('Image uploaded!')
    } catch {
      showToast('Image upload failed', 'error')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const productData = {
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock) || 0,
    }
    try {
      if (editingProduct) {
        await productsAPI.update(editingProduct._id, productData)
        showToast('Product updated!')
      } else {
        await productsAPI.create(productData)
        showToast('Product created!')
      }
      setShowForm(false)
      setEditingProduct(null)
      setForm(emptyForm)
      fetchData()
    } catch (err) {
      showToast(err.response?.data?.message || 'Save failed', 'error')
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      season: product.season,
      image: product.image,
      stock: product.stock?.toString() || '0',
      featured: product.featured || false,
      isNewArrival: product.isNewArrival || false,
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await productsAPI.delete(id)
      showToast('Product deleted')
      fetchData()
    } catch {
      showToast('Delete failed', 'error')
    }
  }

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await ordersAPI.updateStatus(orderId, status)
      showToast('Order status updated')
      fetchData()
    } catch {
      showToast('Update failed', 'error')
    }
  }

  const categories = form.season === 'summer' ? SUMMER_CATEGORIES : WINTER_CATEGORIES

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="font-display text-3xl font-semibold mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b border-neutral-200 dark:border-neutral-800">
        {['products', 'orders'].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`pb-3 text-sm font-medium capitalize transition-colors border-b-2 ${
              tab === t
                ? 'border-accent text-accent'
                : 'border-transparent text-neutral-500 hover:text-brand'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : tab === 'products' ? (
        <>
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-neutral-500">{products.length} products</p>
            <button
              onClick={() => {
                setShowForm(true)
                setEditingProduct(null)
                setForm(emptyForm)
              }}
              className="flex items-center gap-2 px-4 py-2 bg-brand text-white text-sm rounded-lg hover:bg-accent transition-colors"
            >
              <Plus size={16} /> Add Product
            </button>
          </div>

          {/* Product form modal */}
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
              <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <h2 className="font-medium text-lg mb-4">
                  {editingProduct ? 'Edit Product' : 'Add Product'}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input name="name" required placeholder="Product name" value={form.name} onChange={handleFormChange}
                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700" />
                  <textarea name="description" required placeholder="Description" value={form.description} onChange={handleFormChange} rows={3}
                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700" />
                  <div className="grid grid-cols-2 gap-3">
                    <input name="price" type="number" step="0.01" required placeholder="Price" value={form.price} onChange={handleFormChange}
                      className="px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700" />
                    <input name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleFormChange}
                      className="px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700" />
                  </div>
                  <select name="season" value={form.season} onChange={handleFormChange}
                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700">
                    <option value="summer">Summer</option>
                    <option value="winter">Winter</option>
                  </select>
                  <select name="category" required value={form.category} onChange={handleFormChange}
                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700">
                    <option value="">Select category</option>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <div>
                    <input type="file" accept="image/*" onChange={handleImageUpload}
                      className="w-full text-sm" />
                    {form.image && (
                      <img src={form.image} alt="Preview" className="mt-2 w-20 h-20 object-cover rounded" />
                    )}
                  </div>
                  <input name="image" placeholder="Or paste image URL" value={form.image} onChange={handleFormChange}
                    className="w-full px-3 py-2 border rounded-lg text-sm dark:bg-neutral-800 dark:border-neutral-700" />
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" name="featured" checked={form.featured} onChange={handleFormChange} /> Featured
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                      <input type="checkbox" name="isNewArrival" checked={form.isNewArrival} onChange={handleFormChange} /> New Arrival
                    </label>
                  </div>
                  <div className="flex gap-3">
                    <button type="submit" className="flex-1 py-2 bg-brand text-white text-sm rounded-lg hover:bg-accent">
                      {editingProduct ? 'Update' : 'Create'}
                    </button>
                    <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg text-sm">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Products table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 text-left text-neutral-500">
                  <th className="pb-3 pr-4">Product</th>
                  <th className="pb-3 pr-4">Category</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Stock</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p._id} className="border-b border-neutral-100 dark:border-neutral-800">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded" />
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-neutral-500">{p.category}</td>
                    <td className="py-3 pr-4">${p.price.toFixed(2)}</td>
                    <td className="py-3 pr-4">{p.stock}</td>
                    <td className="py-3">
                      <div className="flex gap-2">
                        <button onClick={() => handleEdit(p)} className="p-1.5 text-neutral-400 hover:text-accent">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(p._id)} className="p-1.5 text-neutral-400 hover:text-red-500">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        /* Orders tab */
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-12 text-neutral-400">
              <Package size={40} className="mx-auto mb-3 opacity-50" />
              <p>No orders yet</p>
            </div>
          ) : (
            orders.map((order) => (
              <div key={order._id} className="p-4 bg-white dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-800">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-neutral-400">
                      {order.user?.name} · {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                    className="text-xs px-2 py-1 border rounded-lg dark:bg-neutral-800 dark:border-neutral-700"
                  >
                    {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div className="text-sm text-neutral-500">
                  {order.items.length} item(s) · ${order.total.toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
