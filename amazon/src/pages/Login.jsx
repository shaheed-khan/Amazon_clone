import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaEnvelope, FaLock } from 'react-icons/fa'

const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    
    // Simple validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }
    
    // Simulate login - In real app, you'd call an API
    // For demo, any email/password works
    if (formData.email.includes('@') && formData.password.length >= 3) {
      localStorage.setItem('amazon_user', JSON.stringify({ email: formData.email }))
      navigate('/')
    } else {
      setError('Invalid email or password')
    }
  }
  
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        {/* Amazon Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-bold">
            Amazon<span className="text-[#FEBD69]">.in</span>
          </Link>
        </div>
        
        <h2 className="text-2xl font-bold mb-6">Sign in</h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Email or mobile phone number</label>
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
                placeholder="••••••••"
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold py-2 rounded transition-colors"
          >
            Continue
          </button>
        </form>
        
        <div className="mt-6 text-sm text-gray-600">
          <p>By continuing, you agree to Amazon's <a href="#" className="text-blue-600">Conditions of Use</a> and <a href="#" className="text-blue-600">Privacy Notice</a>.</p>
        </div>
        
        <div className="mt-4 text-center">
          <Link to="/signup" className="text-blue-600 text-sm hover:underline">
            Create your Amazon account
          </Link>
        </div>
        
        <hr className="my-6" />
        
        <div className="text-center text-sm text-gray-600">
          <p>New to Amazon?</p>
          <Link
            to="/signup"
            className="mt-2 inline-block w-full bg-white border border-gray-300 hover:bg-gray-100 text-black font-bold py-2 rounded transition-colors"
          >
            Create your Amazon account
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login