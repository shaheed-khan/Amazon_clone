// src/pages/PaymentMethod.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCreditCard, FaGooglePay, FaWallet, FaAmazonPay, FaMoneyBillWave, FaCheckCircle } from 'react-icons/fa'

const PaymentMethod = () => {
  const navigate = useNavigate()
  const [selectedMethod, setSelectedMethod] = useState('')

  useEffect(() => {
    const address = localStorage.getItem('shipping_address')
    if (!address) navigate('/address')
  }, [navigate])

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: <FaCreditCard />, description: 'Pay using your card securely' },
    { id: 'upi', name: 'UPI', icon: <FaGooglePay />, description: 'Google Pay, PhonePe, Paytm' },
    { id: 'netbanking', name: 'Net Banking', icon: <FaWallet />, description: 'All major banks' },
    { id: 'amazonpay', name: 'Amazon Pay', icon: <FaAmazonPay />, description: 'Use Amazon Pay balance' },
    { id: 'cod', name: 'Cash on Delivery', icon: <FaMoneyBillWave />, description: 'Pay when you receive' }
  ]

  const handleContinue = () => {
    if (!selectedMethod) {
      alert('Please select a payment method')
      return
    }
    const method = paymentMethods.find(m => m.id === selectedMethod)
    // Save only serializable data – remove icon (React component)
    const methodToStore = {
      id: method.id,
      name: method.name,
      description: method.description
    }
    localStorage.setItem('payment_method', JSON.stringify(methodToStore))
    navigate('/order-confirmation')
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-[#FEBD69] rounded-full flex items-center justify-center text-white font-bold">✓</div>
              <span className="text-xs mt-1 text-gray-600">Address</span>
            </div>
            <div className="flex-1 h-0.5 bg-[#FEBD69] mx-2"></div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-[#FEBD69] rounded-full flex items-center justify-center text-white font-bold">2</div>
              <span className="text-xs mt-1 font-medium text-[#FEBD69]">Payment</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">3</div>
              <span className="text-xs mt-1 text-gray-500">Confirm</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b">
            <h1 className="text-2xl font-bold">Select Payment Method</h1>
            <p className="text-gray-600 mt-1">Choose how you want to pay</p>
          </div>

          <div className="divide-y">
            {paymentMethods.map((method) => (
              <div
                key={method.id}
                className={`p-4 cursor-pointer transition-colors ${selectedMethod === method.id ? 'bg-[#FEBD69]/10 border-l-4 border-[#FEBD69]' : 'hover:bg-gray-50'}`}
                onClick={() => setSelectedMethod(method.id)}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-5 h-5 rounded-full border-2 mt-1 flex-shrink-0 ${selectedMethod === method.id ? 'border-[#FEBD69] bg-[#FEBD69]' : 'border-gray-400'}`}>
                    {selectedMethod === method.id && <FaCheckCircle className="text-white text-xs -mt-0.5 -ml-0.5" />}
                  </div>
                  <div className="flex-grow flex items-center gap-4">
                    <div className={`text-2xl ${selectedMethod === method.id ? 'text-[#FEBD69]' : 'text-gray-500'}`}>
                      {method.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{method.name}</h3>
                      <p className="text-sm text-gray-500">{method.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-gray-50 border-t flex justify-between">
            <button onClick={() => navigate('/address')} className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-100">
              ← Back
            </button>
            <button onClick={handleContinue} className="px-8 py-2 bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold rounded-md">
              Continue to Confirmation
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentMethod