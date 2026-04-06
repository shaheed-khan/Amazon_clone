import React from 'react'
import { useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Products = () => {
  const { category } = useParams()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  
  const filteredProducts = products.filter(
    product => product.category === category
  )

  const categoryTitle = category === 'men' ? "Men's Fashion" :
                        category === 'women' ? "Women's Fashion" :
                        category === 'electronics' ? "Electronics" :
                        category === 'books' ? "Books" : "Products"

  const handleAddToCart = (product) => {
    if (!user) {
      navigate('/login')
      return
    }
    addToCart(product)
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="container mx-auto px-4 py-4">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-4">
          <span className="hover:text-[#007185] cursor-pointer">Home</span>
          <span className="mx-2">›</span>
          <span className="text-gray-800">{categoryTitle}</span>
        </div>

        {/* Results Count */}
        <p className="text-sm text-gray-600 mb-4">{filteredProducts.length} results for "{categoryTitle}"</p>

        {/* Products Grid - Amazon Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white p-4 shadow-sm hover:shadow-md transition">
              {/* Product Image */}
              <div className="h-48 flex items-center justify-center mb-4">
                <img src={product.image} alt={product.name} className="max-h-full object-contain" />
              </div>
              
              {/* Product Title */}
              <h3 className="font-medium text-[#007185] hover:underline cursor-pointer line-clamp-2">
                {product.name}
              </h3>
              
              {/* Price */}
              <div className="mt-2">
                <span className="text-xs align-top">$</span>
                <span className="text-2xl font-bold">{Math.floor(product.price)}</span>
                <span className="text-xs">.{Math.round((product.price % 1) * 100)}</span>
              </div>
              
              {/* Prime Badge */}
              <div className="flex items-center gap-1 mt-1">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/AmazonPrimeLogo.svg/1200px-AmazonPrimeLogo.svg.png" 
                     alt="Prime" className="h-4" />
                <span className="text-xs text-gray-500">FREE Delivery</span>
              </div>
              
              {/* Description */}
              <p className="text-xs text-gray-600 mt-2 line-clamp-2">{product.description}</p>
              
              {/* Add to Cart Button */}
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full mt-4 bg-[#FFD814] border cursor-pointer scale-95 border-[#FCD200] py-2 rounded-md hover:bg-[#F7CA00] text-sm font-medium "
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Products