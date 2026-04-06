import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  
  const subtotal = getCartTotal()
  const shipping = subtotal > 500 ? 0 : 40
  const total = subtotal + shipping
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12">
        <div className="text-center">
          <FaShoppingCart className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-6">Add items to your cart to see them here</p>
          <Link
            to="/"
            className="bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 px-6 rounded transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    )
  }
  
  return (
    <div className="bg-gray-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Cart Items */}
          <div className="flex-grow">
            <div className="bg-white rounded-lg shadow-sm">
              {cart.map((item, index) => (
                <div key={item.id} className={`p-4 flex gap-4 ${index !== cart.length - 1 ? 'border-b' : ''}`}>
                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-contain bg-gray-50 rounded"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/100x100?text=Product'
                    }}
                  />
                  
                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="font-medium text-gray-800 mb-1">{item.name}</h3>
                    <p className="text-sm text-gray-500 mb-2">{item.description}</p>
                    <div className="flex items-center gap-4">
                      {/* Quantity Selector */}
                      <div className="flex items-center border rounded-md">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          -
                        </button>
                        <span className="px-4 py-1 border-x">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          +
                        </button>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm"
                      >
                        <FaTrash /> Remove
                      </button>
                    </div>
                  </div>
                  
                  {/* Price */}
                  <div className="text-right">
                    <p className="font-bold text-lg">₹{item.price.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Total: ₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Clear Cart Button */}
            {cart.length > 1 && (
              <button
                onClick={clearCart}
                className="mt-4 text-red-500 hover:text-red-700 text-sm flex items-center gap-1"
              >
                <FaTrash /> Clear all items
              </button>
            )}
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-gray-600">
                  <span>Items ({cart.reduce((sum, i) => sum + i.quantity, 0)})</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-xs text-green-600 mt-1">
                      Add ₹{500 - subtotal} more for FREE shipping
                    </p>
                  )}
                </div>
              </div>
              
              <button
                onClick={() => navigate('/address')}
                className="w-full bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 rounded transition-colors"
              >
                Proceed to Checkout
              </button>
              
              <Link
                to="/"
                className="mt-4 flex items-center justify-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
              >
                <FaArrowLeft /> Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart