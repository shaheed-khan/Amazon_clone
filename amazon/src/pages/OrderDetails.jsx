import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaMapMarkerAlt, FaCreditCard, FaTruck, FaBox, FaCalendar, FaArrowLeft } from 'react-icons/fa'

const OrderDetails = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const order = location.state?.order

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p>Order not found</p>
          <button onClick={() => navigate('/orders')} className="mt-4 text-blue-600">Go to Orders</button>
        </div>
      </div>
    )
  }

  const deliveryDate = new Date(order.estimatedDelivery).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/orders')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <FaArrowLeft /> Back to Orders
        </button>

        {/* Order Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-start flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold">Order Details</h1>
              <p className="text-gray-500 mt-1">Order #{order.orderNumber}</p>
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                {order.status}
              </span>
              <p className="text-sm text-gray-500 mt-2">
                Placed on {new Date(order.date).toLocaleDateString('en-IN')}
              </p>
            </div>
          </div>
        </div>

        {/* Delivery Info */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <FaTruck className="text-green-600 text-xl" />
            <h2 className="text-lg font-bold">Delivery Information</h2>
          </div>
          <div className="border-l-4 border-green-500 pl-4">
            <p className="font-semibold">Estimated Delivery: {deliveryDate}</p>
            <p className="text-sm text-gray-600 mt-1">Your order has been confirmed and will be shipped soon</p>
          </div>
        </div>

        {/* Items */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold mb-4">Items in your order</h2>
          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex gap-4 border-b pb-4 last:border-0">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded" />
                <div className="flex-grow">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                  <p className="text-sm text-gray-500">Price: ₹{item.price.toLocaleString()}</p>
                  {item.returnRequested && (
                    <span className="text-xs text-red-600 mt-1 inline-block">Return requested</span>
                  )}
                </div>
                <div className="text-right">
                  <p className="font-bold">₹{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Address */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Payment Method */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <FaCreditCard className="text-[#FEBD69] text-xl" />
              <h2 className="text-lg font-bold">Payment Method</h2>
            </div>
            <div>
              <p className="font-medium">{order.paymentMethod.name}</p>
              <p className="text-sm text-gray-500">{order.paymentMethod.description}</p>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600">Total Paid: <span className="font-bold">₹{order.total.toLocaleString()}</span></p>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <FaMapMarkerAlt className="text-[#FEBD69] text-xl" />
              <h2 className="text-lg font-bold">Shipping Address</h2>
            </div>
            <div>
              <p className="font-medium">{order.address.fullName}</p>
              <p className="text-gray-600">{order.address.address}</p>
              <p className="text-gray-600">{order.address.city}, {order.address.state} - {order.address.pincode}</p>
              <p className="text-gray-600">📞 {order.address.phone}</p>
            </div>
          </div>
        </div>

        {/* Return Policy */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4 text-sm text-blue-800">
          <FaBox className="inline mr-2" />
          <span>Return Policy: You can return this item within 7 days of delivery for a full refund. No questions asked.</span>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails