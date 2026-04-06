import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaBox, FaTruck, FaCheckCircle, FaSync, FaUndo, FaEye } from 'react-icons/fa'

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [returningItem, setReturningItem] = useState(null)

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders)
  }, [])

  const handleReturnItem = (orderId, itemId) => {
    if (window.confirm('Are you sure you want to return this item?')) {
      setReturningItem(itemId)
      
      const updatedOrders = orders.map(order => {
        if (order.id === orderId) {
          const updatedItems = order.items.map(item => {
            if (item.id === itemId) {
              return { ...item, returnRequested: true, returnStatus: 'Requested' }
            }
            return item
          })
          // Check if all items have return requested
          const allReturned = updatedItems.every(item => item.returnRequested)
          return {
            ...order,
            items: updatedItems,
            status: allReturned ? 'Return Requested' : order.status,
            returnDetails: {
              ...order.returnDetails,
              [itemId]: { requestedAt: new Date().toISOString() }
            }
          }
        }
        return order
      })
      
      setOrders(updatedOrders)
      localStorage.setItem('orders', JSON.stringify(updatedOrders))
      
      setTimeout(() => {
        setReturningItem(null)
        alert('Return request submitted for this item! You will receive refund within 5-7 business days.')
      }, 500)
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'Confirmed': return 'text-blue-600 bg-blue-100'
      case 'Shipped': return 'text-purple-600 bg-purple-100'
      case 'Out for Delivery': return 'text-orange-600 bg-orange-100'
      case 'Delivered': return 'text-green-600 bg-green-100'
      case 'Return Requested': return 'text-red-600 bg-red-100'
      case 'Returned': return 'text-gray-600 bg-gray-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Confirmed': return <FaCheckCircle />
      case 'Shipped': return <FaTruck />
      case 'Out for Delivery': return <FaTruck />
      case 'Delivered': return <FaCheckCircle />
      case 'Return Requested': return <FaUndo />
      default: return <FaBox />
    }
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <FaBox className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-600 mb-2">No orders yet</h2>
          <p className="text-gray-500 mb-6">You haven't placed any orders yet</p>
          <Link
            to="/"
            className="bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold px-6 py-2 rounded-md inline-block"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Your Orders</h1>
        
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              {/* Order Header */}
              <div className="bg-gray-50 p-4 border-b flex flex-wrap justify-between items-center gap-3">
                <div>
                  <p className="text-sm text-gray-500">ORDER PLACED</p>
                  <p className="font-medium">{new Date(order.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">TOTAL</p>
                  <p className="font-bold">₹{order.total.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">ORDER NUMBER</p>
                  <p className="font-mono text-sm">{order.orderNumber}</p>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-2 ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </span>
                </div>
              </div>
              
              {/* Order Items with individual return button */}
              <div className="divide-y">
                {order.items.map((item, idx) => (
                  <div key={idx} className="p-4 flex gap-4">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded" />
                    <div className="flex-grow">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      <p className="text-sm font-semibold mt-1">₹{(item.price * item.quantity).toLocaleString()}</p>
                      {item.returnRequested && (
                        <span className="text-xs text-red-600 mt-1 inline-block">Return requested</span>
                      )}
                    </div>
                    <div>
                      {!item.returnRequested && order.status !== 'Return Requested' && order.status !== 'Returned' && (
                        <button
                          onClick={() => handleReturnItem(order.id, item.id)}
                          disabled={returningItem === item.id}
                          className="text-red-600 text-sm border border-red-300 px-3 py-1 rounded hover:bg-red-50 disabled:opacity-50"
                        >
                          {returningItem === item.id ? 'Processing...' : 'Return Item'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Order Footer with Actions */}
              <div className="bg-gray-50 p-4 border-t flex flex-wrap justify-between items-center gap-3">
                <div className="text-sm text-gray-600">
                  <p>Delivery Address: {order.address.city}, {order.address.state}</p>
                  <p>Payment: {order.paymentMethod.name}</p>
                </div>
                <Link
                  to={`/order-details/${order.id}`}
                  state={{ order }}
                  className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 text-sm font-medium flex items-center gap-2"
                >
                  <FaEye /> View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Orders