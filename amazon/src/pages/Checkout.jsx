import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCheckCircle, FaTruck, FaWallet } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const Checkout = () => {
  const { cart, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [orderPlaced, setOrderPlaced] = useState(false)
  
  useEffect(() => {
    // Load saved address
    const savedAddress = localStorage.getItem('shipping_address')
    if (!savedAddress) {
      navigate('/address')
      return
    }
    setAddress(JSON.parse(savedAddress))
  }, [navigate])
  
  const subtotal = getCartTotal()
  const shipping = subtotal > 500 ? 0 : 40
  const total = subtotal + shipping
  
  const handlePlaceOrder = () => {
    // Create order object
    const order = {
      id: 'ORD' + Date.now(),
      items: cart,
      address: address,
      paymentMethod: paymentMethod,
      subtotal: subtotal,
      shipping: shipping,
      total: total,
      date: new Date().toISOString(),
      status: 'Confirmed'
    }
    
    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.push(order)
    localStorage.setItem('orders', JSON.stringify(orders))
    
    // Clear cart and show success
    clearCart()
    setOrderPlaced(true)
    
    // Redirect to home after 3 seconds
    setTimeout(() => {
      navigate('/')
    }, 3000)
  }
  
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg max-w-md">
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
          <p className="text-gray-600 mb-4">Thank you for shopping with us.</p>
          <p className="text-sm text-gray-500">Redirecting you to home page...</p>
        </div>
      </div>
    )
  }
  
  if (!address) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-2xl font-bold mb-6">Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Side - Address & Payment */}
          <div className="flex-grow space-y-6">
            {/* Address Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaMapMarkerAlt className="text-[#FEBD69]" />
                <h2 className="text-lg font-bold">Delivery Address</h2>
              </div>
              <div className="border-t pt-4">
                <p className="font-medium">{address.fullName}</p>
                <p className="text-gray-600">{address.address}</p>
                <p className="text-gray-600">
                  {address.city}, {address.state} - {address.pincode}
                </p>
                <p className="text-gray-600">Phone: {address.phone}</p>
                {address.landmark && <p className="text-gray-600">Landmark: {address.landmark}</p>}
              </div>
              <button
                onClick={() => navigate('/address')}
                className="mt-3 text-blue-600 text-sm hover:underline"
              >
                Change Address →
              </button>
            </div>
            
            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaWallet className="text-[#FEBD69]" />
                <h2 className="text-lg font-bold">Payment Method</h2>
              </div>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">Cash on Delivery (COD)</p>
                    <p className="text-sm text-gray-500">Pay with cash when you receive the order</p>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">Credit/Debit Card</p>
                    <p className="text-sm text-gray-500">Pay securely with your card</p>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="payment"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-medium">UPI / Net Banking</p>
                    <p className="text-sm text-gray-500">Google Pay, PhonePe, etc.</p>
                  </div>
                </label>
              </div>
            </div>
          </div>
          
          {/* Right Side - Order Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>
              
              {/* Items List */}
              <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-3">
                    <img src={item.image} alt="" className="w-12 h-12 object-contain" />
                    <div className="flex-grow">
                      <p className="text-sm font-medium line-clamp-2">{item.name}</p>
                      <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-medium">₹{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Items Total</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
                  <span>Total Amount</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>
              
              <button
                onClick={handlePlaceOrder}
                className="w-full mt-6 bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-3 rounded transition-colors"
              >
                Place Your Order
              </button>
              
              <p className="text-xs text-gray-500 text-center mt-3">
                By placing your order, you agree to Amazon's <a href="#" className="text-blue-600">terms of use</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout