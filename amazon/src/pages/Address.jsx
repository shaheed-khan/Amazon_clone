import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaMapMarkerAlt, FaBuilding, FaPhone, FaCity, FaRegEnvelope } from 'react-icons/fa'

const Address = () => {
  const navigate = useNavigate()
  const [address, setAddress] = useState({
    fullName: '',
    phone: '',
    pincode: '',
    address: '',
    city: '',
    state: '',
    landmark: ''
  })
  
  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    // Save address to localStorage
    localStorage.setItem('shipping_address', JSON.stringify(address))
    // Navigate to payment method page (works for both cart and buy now)
    navigate('/payment-method')
  }
  
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Header */}
          <div className="bg-[#232F3E] text-white p-4">
            <h1 className="text-xl font-bold">Select a delivery address</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <div className="relative">
                  <FaRegEnvelope className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    value={address.fullName}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Mobile Number *</label>
                <div className="relative">
                  <FaPhone className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    value={address.phone}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                    placeholder="10-digit mobile number"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Pincode *</label>
                <div className="relative">
                  <FaMapMarkerAlt className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="pincode"
                    value={address.pincode}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                    placeholder="6-digit pincode"
                  />
                </div>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Address (House No, Building, Street) *</label>
                <div className="relative">
                  <FaBuilding className="absolute left-3 top-3 text-gray-400" />
                  <textarea
                    name="address"
                    value={address.address}
                    onChange={handleChange}
                    required
                    rows="2"
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                    placeholder="Enter your full address"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">City *</label>
                <div className="relative">
                  <FaCity className="absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    name="city"
                    value={address.city}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                    placeholder="City/District"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">State *</label>
                <select
                  name="state"
                  value={address.state}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                >
                  <option value="">Select State</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Delhi">Delhi</option>
                  <option value="West Bengal">West Bengal</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Landmark (Optional)</label>
                <input
                  type="text"
                  name="landmark"
                  value={address.landmark}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                  placeholder="Near any landmark"
                />
              </div>
            </div>
            
            <div className="mt-6 flex gap-4">
              <button
                type="submit"
                className="bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 px-6 rounded transition-colors"
              >
                Deliver to this address
              </button>
              <button
                type="button"
                onClick={() => navigate('/cart')}
                className="border border-gray-300 hover:bg-gray-100 text-gray-700 font-medium py-2 px-6 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Address