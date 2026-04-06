import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaMapMarkerAlt, FaCreditCard, FaBox, FaTruck, FaShieldAlt } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const OrderConfirmation = () => {
  const { cart, clearCart } = useCart()
  const navigate = useNavigate()
  const [address, setAddress] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState(null)
  const [items, setItems] = useState([])
  const [isBuyNow, setIsBuyNow] = useState(false)
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)

  useEffect(() => {
    const savedAddress = localStorage.getItem('shipping_address')
    const savedPayment = localStorage.getItem('payment_method')
    const buyNowItem = localStorage.getItem('buy_now_item')
    const buyNowFlag = localStorage.getItem('is_buy_now') === 'true'

    if (!savedAddress) {
      navigate('/address')
      return
    }
    if (!savedPayment) {
      navigate('/payment-method')
      return
    }

    setAddress(JSON.parse(savedAddress))
    setPaymentMethod(JSON.parse(savedPayment))

    if (buyNowFlag && buyNowItem) {
      setIsBuyNow(true)
      setItems([JSON.parse(buyNowItem)])
    } else {
      setItems(cart)
    }
  }, [cart, navigate])

  const subtotal = items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0)
  const shipping = subtotal > 500 ? 0 : 40
  const tax = Math.round(subtotal * 0.05) // 5% GST
  const total = subtotal + shipping + tax

  const handlePlaceOrder = () => {
    setIsPlacingOrder(true)

    const orderItems = items.map(item => ({
      ...item,
      quantity: item.quantity || 1
    }))

    const order = {
      id: 'ORD' + Date.now(),
      orderNumber: 'OD' + Math.floor(Math.random() * 1000000000),
      items: orderItems,
      address: address,
      paymentMethod: paymentMethod,
      subtotal: subtotal,
      shipping: shipping,
      tax: tax,
      total: total,
      date: new Date().toISOString(),
      status: 'Confirmed',
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
    }

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.unshift(order)
    localStorage.setItem('orders', JSON.stringify(orders))

    // Clear cart if it was a normal cart order
    if (!isBuyNow) {
      clearCart()
    }

    // Clear buy now flags
    localStorage.removeItem('buy_now_item')
    localStorage.removeItem('is_buy_now')

    setTimeout(() => {
      setIsPlacingOrder(false)
      navigate('/order-placed', { state: { order } })
    }, 1500)
  }

  if (!address || !paymentMethod) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-[#FEBD69] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <span className="text-xs mt-1 text-gray-600">Address</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#FEBD69] mx-2"></div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-[#FEBD69] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <span className="text-xs mt-1 text-gray-600">Payment</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#FEBD69] mx-2"></div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-[#FEBD69] rounded-full flex items-center justify-center text-white font-bold">3</div>
              <span className="text-xs mt-1 font-medium text-[#FEBD69]">Confirm</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Side - Order Details */}
          <div className="flex-grow space-y-6">
            {/* Address Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaMapMarkerAlt className="text-[#FEBD69]" />
                <h2 className="text-lg font-bold">Delivery Address</h2>
              </div>
              <div className="border-t pt-4">
                <p className="font-medium">{address.fullName}</p>
                <p className="text-gray-600">{address.address}</p>
                <p className="text-gray-600">{address.city}, {address.state} - {address.pincode}</p>
                <p className="text-gray-600">📞 {address.phone}</p>
              </div>
            </div>

            {/* Payment Method Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <FaCreditCard className="text-[#FEBD69]" />
                <h2 className="text-lg font-bold">Payment Method</h2>
              </div>
              <div className="border-t pt-4">
                <div>
                  <p className="font-medium">{paymentMethod.name}</p>
                  <p className="text-sm text-gray-500">{paymentMethod.description}</p>
                </div>
              </div>
            </div>

            {/* Items Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-lg font-bold mb-4">Order Items ({items.length})</h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 border-b pb-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-contain bg-gray-50 rounded" />
                    <div className="flex-grow">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">Qty: {item.quantity || 1}</p>
                    </div>
                    <p className="font-bold">₹{((item.price) * (item.quantity || 1)).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Payment Summary */}
          <div className="lg:w-96">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h2 className="text-lg font-bold mb-4">Order Summary</h2>

              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Items Total</span>
                  <span>₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax (5% GST)</span>
                  <span>₹{tax.toLocaleString()}</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between font-bold text-xl">
                    <span>Total Amount</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <FaShieldAlt />
                  <span>Secure Payment Protected</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FaTruck />
                  <span>Free delivery on orders above ₹500</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <FaBox />
                  <span>Easy returns within 7 days</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isPlacingOrder}
                className={`w-full mt-6 py-3 rounded-md font-bold transition-all ${
                  isPlacingOrder 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-[#FEBD69] hover:bg-[#f3a847]'
                } text-black`}
              >
                {isPlacingOrder ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Placing Order...
                  </span>
                ) : (
                  'Place Order'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderConfirmation