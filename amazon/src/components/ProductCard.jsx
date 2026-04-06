import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const [isAnimating, setIsAnimating] = useState(false)

  // Rating stars generate karo
  const renderStars = (rating) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={i} className="text-yellow-400 text-sm" />)
    }
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 text-sm" />)
    }
    const emptyStars = 5 - stars.length
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-yellow-400 text-sm" />)
    }
    return stars
  }

  const handleAddToCart = () => {
    setIsAnimating(true)
    addToCart(product)
    setTimeout(() => setIsAnimating(false), 200)
  }

  const handleBuyNow = () => {
    // Store single item for buy now flow
    localStorage.setItem('buy_now_item', JSON.stringify(product))
    localStorage.setItem('is_buy_now', 'true')
    navigate('/address')
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="h-48 flex items-center justify-center bg-gray-50 rounded-lg mb-3">
        <img 
          src={product.image} 
          alt={product.name}
          className="max-h-full object-contain"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x200?text=Product'
          }}
        />
      </div>
      
      {/* Product Name */}
      <h3 className="font-medium text-gray-800 line-clamp-2 h-12 mb-2">
        {product.name}
      </h3>
      
      {/* Rating */}
      <div className="flex items-center gap-1 mb-2">
        {renderStars(product.rating)}
        <span className="text-xs text-gray-500 ml-1">({product.rating})</span>
      </div>
      
      {/* Price */}
      <div className="mb-3">
        <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
      </div>
      
      {/* Description */}
      <p className="text-xs text-gray-500 mb-3 line-clamp-2">
        {product.description}
      </p>
      
      {/* Buttons Row */}
      <div className="flex gap-2">
        <button
          onClick={handleAddToCart}
          className={`flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 rounded-md transition-all duration-200 ${
            isAnimating ? 'scale-95 bg-yellow-600' : 'scale-100'
          }`}
        >
          {isAnimating ? 'Adding...' : 'Add to Cart'}
        </button>
        <button
          onClick={handleBuyNow}
          className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-2 rounded-md transition-colors"
        >
          Buy Now
        </button>
      </div>
    </div>
  )
}

export default ProductCard