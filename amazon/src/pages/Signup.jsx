import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser, FaEnvelope, FaLock } from 'react-icons/fa'

const Signup = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    
    // Validation
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      setError('Please fill in all fields')
      return
    }
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }
    
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    
    // Simulate signup
    localStorage.setItem('amazon_user', JSON.stringify({ 
      name: formData.name,
      email: formData.email 
    }))
    navigate('/')
  }
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold">
            Amazon<span className="text-[#FEBD69]">.in</span>
          </Link>
        </div>
        
        <h2 className="text-2xl font-bold mb-6">Create account</h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Your name</label>
            <div className="relative">
              <FaUser className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                placeholder="First and last name"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Email</label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                placeholder="you@example.com"
              />
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Password</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                placeholder="At least 6 characters"
              />
            </div>
          </div>
          
          <div className="mb-6">
            <label className="block text-sm font-bold mb-2">Re-enter password</label>
            <div className="relative">
              <FaLock className="absolute left-3 top-3 text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#FEBD69]"
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 rounded transition-colors"
          >
            Create your Amazon account
          </button>
        </form>
        
        <hr className="my-6" />
        
        <div className="text-center text-sm">
          <p className="text-gray-600">Already have an account?</p>
          <Link to="/login" className="text-blue-600 hover:underline font-medium">
            Sign in →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Signup