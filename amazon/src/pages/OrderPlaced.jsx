import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaCheckCircle, FaTruck, FaBox, FaFileInvoice } from 'react-icons/fa'

const OrderPlaced = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const order = location.state?.order
  
  useEffect(() => {
    if (!order) {
      navigate('/')
    }
    
    // Confetti effect (optional - add confetti library if you want)
    console.log('Order placed successfully!')
  }, [order, navigate])
  
  if (!order) return null
  
  const deliveryDate = new Date(order.estimatedDelivery).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long'
  })
  
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Success Animation Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden text-center animate-slide-in">
          {/* Green Header */}
          <div className="bg-green-500 p-8">
            <div className="animate-bounce">
              <FaCheckCircle className="text-white text-6xl mx-auto" />
            </div>
            <h1 className="text-white text-2xl md:text-3xl font-bold mt-4">
              Order Placed Successfully!
            </h1>
            <p className="text-green-100 mt-2">Thank you for shopping with us</p>
          </div>
          
          {/* Order Details */}
          <div className="p-6 border-b">
            <div className="flex justify-between items-center mb-4">
              <div className="text-left">
                <p className="text-sm text-gray-500">Order Number</p>
                <p className="font-mono font-bold text-lg">{order.orderNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Order Date</p>
                <p className="font-medium">{new Date(order.date).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
            
            {/* Delivery Info */}
            <div className="bg-yellow-50 p-4 rounded-lg mt-4">
              <div className="flex items-center gap-3">
                <FaTruck className="text-green-600 text-2xl" />
                <div className="text-left">
                  <p className="font-semibold text-green-800">Estimated Delivery by {deliveryDate}</p>
                  <p className="text-sm text-gray-600">Your order has been confirmed</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="p-6 border-b">
            <h2 className="font-bold text-lg mb-3 text-left">Order Summary</h2>
            <div className="space-y-2">
              {order.items.slice(0, 2).map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span>{item.name} x{item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
              {order.items.length > 2 && (
                <p className="text-sm text-gray-500 text-left">+ {order.items.length - 2} more items</p>
              )}
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between font-bold">
                  <span>Total Paid</span>
                  <span>₹{order.total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="p-6 flex gap-4">
            <button
              onClick={() => navigate('/orders')}
              className="flex-1 bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <FaFileInvoice />
              View Order Details
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium py-2 rounded-md transition-colors"
            >
              Continue Shopping
            </button>
          </div>
          
          {/* WhatsApp/Email Share (Optional) */}
          <div className="p-4 bg-gray-50 text-center text-sm text-gray-500">
            <p>Confirmation sent to your email • Order tracking available</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderPlaced