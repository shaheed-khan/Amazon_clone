import React, { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

const CategoryPage = () => {
  const { category } = useParams()

  console.log('CategoryPage rendered for:', category)
  console.log('All products:', products.map(p => ({ id: p.id, name: p.name, category: p.category })))

  const categoryNames = {
    bestsellers: 'Best Sellers',
    mobiles: 'Mobiles',
    'todays-deals': "Today's Deals",
    'customer-service': 'Customer Service',
    'new-releases': 'New Releases',
    prime: 'Prime',
    fashion: 'Fashion',
    electronics: 'Electronics',
    'home-kitchen': 'Home & Kitchen',
    computers: 'Computers'
  }

  // Strict filter by category (case-sensitive, exact match)
  const getByCategory = (cat) => {
    const filtered = products.filter(p => p.category === cat)
    console.log(`getByCategory('${cat}') returned:`, filtered.map(p => p.name))
    return filtered
  }

  // Bestsellers: 2 from each main category (excluding 'bestseller' itself)
  const getBestsellers = () => {
    const cats = ['men', 'women', 'kids', 'mobiles', 'computers', 'electronics', 'home']
    let result = []
    for (let cat of cats) {
      const items = products.filter(p => p.category === cat)
      result.push(...items.slice(0, 2))
    }
    console.log('Bestsellers computed:', result.map(p => p.name))
    return result
  }

  const getPageData = () => {
    switch (category) {
      case 'bestsellers':
        return { type: 'array', data: getBestsellers() }
      case 'mobiles':
        return { type: 'array', data: getByCategory('mobiles') }
      case 'computers':
        return { type: 'array', data: getByCategory('computers') }
      case 'fashion':
        return {
          type: 'sections',
          data: {
            men: getByCategory('men'),
            women: getByCategory('women'),
            kids: getByCategory('kids')
          }
        }
      case 'electronics':
        return { type: 'array', data: getByCategory('electronics') }
      case 'home-kitchen':
        return { type: 'array', data: getByCategory('home') }
      case 'todays-deals':
        return { type: 'array', data: products.slice(0, 8) }
      case 'new-releases':
        return { type: 'array', data: products.slice(-8) }
      case 'prime':
        return { type: 'array', data: products.filter(p => p.price >= 1500) }
      default:
        return { type: 'array', data: [] }
    }
  }

  const pageData = useMemo(() => getPageData(), [category])
  const title = categoryNames[category] || category

  // Customer Service special page
  if (category === 'customer-service') {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="text-blue-600 hover:underline text-sm">← Back to Home</Link>
          <div className="bg-white rounded-lg shadow-sm p-8 text-center mt-4">
            <h1 className="text-2xl font-bold mb-4">Customer Service</h1>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="border p-4 rounded"><h3 className="font-bold">📞 Call</h3><p>1-800-123-4567</p></div>
              <div className="border p-4 rounded"><h3 className="font-bold">💬 Chat</h3><p>24/7</p></div>
              <div className="border p-4 rounded"><h3 className="font-bold">📧 Email</h3><p>support@amazonclone.com</p></div>
              <div className="border p-4 rounded"><h3 className="font-bold">📦 Returns</h3><p>7 days</p></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Fashion page with sections
  if (category === 'fashion' && pageData.type === 'sections') {
    const { men, women, kids } = pageData.data
    return (
      <div className="min-h-screen bg-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="mb-4">
            <Link to="/" className="text-blue-600 hover:underline text-sm">Home</Link>
            <span className="text-gray-400 mx-2">›</span>
            <span className="text-gray-600 text-sm">Fashion</span>
          </div>
          <h1 className="text-2xl font-bold mb-6">Fashion Store</h1>

          {men.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-semibold mb-4 border-l-4 border-[#FEBD69] pl-3">👔 Men</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {men.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}

          {women.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-semibold mb-4 border-l-4 border-pink-500 pl-3">👗 Women</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {women.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}

          {kids.length > 0 && (
            <div className="mb-10">
              <h2 className="text-xl font-semibold mb-4 border-l-4 border-green-500 pl-3">🧸 Kids</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {kids.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            </div>
          )}

          {men.length === 0 && women.length === 0 && kids.length === 0 && (
            <div className="bg-white p-8 text-center rounded">No fashion products yet.</div>
          )}
        </div>
      </div>
    )
  }

  // Normal category array
  const productArray = pageData.type === 'array' ? pageData.data : []

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-4">
          <Link to="/" className="text-blue-600 hover:underline text-sm">Home</Link>
          <span className="text-gray-400 mx-2">›</span>
          <span className="text-gray-600 text-sm">{title}</span>
        </div>
        <h1 className="text-2xl font-bold mb-6">{title}</h1>

        {productArray.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <p>No products in <strong>{title}</strong>.</p>
            <p className="text-sm text-gray-500 mt-2">Add products with category <code>'{category}'</code> in src/data/products.js</p>
            <Link to="/" className="inline-block mt-4 bg-[#FEBD69] px-6 py-2 rounded-md">Continue Shopping</Link>
          </div>
        ) : (
          <>
            <p className="text-gray-500 mb-4">{productArray.length} products found</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {productArray.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CategoryPage