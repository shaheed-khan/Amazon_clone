import React, { useEffect } from 'react'
import { FaCheckCircle, FaShoppingCart } from 'react-icons/fa'

const ToastNotification = ({ show, message, productName, onClose }) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose()
      }, 2500)
      return () => clearTimeout(timer)
    }
  }, [show, onClose])
  
  if (!show) return null
  
  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-in">
      <div className="bg-green-50 border-l-4 border-green-500 rounded-lg shadow-lg p-4 min-w-[300px] max-w-md">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="flex-shrink-0">
            <FaCheckCircle className="text-green-500 text-xl" />
          </div>
          
          {/* Content */}
          <div className="flex-grow">
            <div className="flex items-center gap-2">
              <FaShoppingCart className="text-green-600 text-sm" />
              <h3 className="font-semibold text-green-800">Added to Cart!</h3>
            </div>
            <p className="text-sm text-gray-700 mt-1">
              <span className="font-medium">{productName}</span> {message}
            </p>
          </div>
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="flex-shrink-0 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  )
}

export default ToastNotification