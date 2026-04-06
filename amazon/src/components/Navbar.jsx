import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaSearch, FaShoppingCart, FaUser, FaMapMarkerAlt } from 'react-icons/fa'
import { useCart } from '../context/CartContext'

const Navbar = () => {
  const { getCartCount } = useCart()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      navigate(`/search?q=${searchTerm}`)
    }
  }

  return (
    <nav className="bg-[#131921] text-white">
      {/* Top Navbar */}
      <div className="flex items-center px-4 py-2 gap-3 flex-wrap">
        <Link to="/" className="text-2xl font-bold hover:border border-white px-1">
          Amazon<span className="text-[#FEBD69]">.in</span>
        </Link>

        <div className="hidden md:flex items-center gap-1 hover:border border-white px-1">
          <FaMapMarkerAlt className="text-[#FEBD69]" />
          <div>
            <p className="text-xs text-gray-300">Delivering to Bengaluru 562130</p>
            <p className="text-sm font-bold">Update location</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex flex-grow max-w-2xl">
          <select className="hidden md:block bg-gray-200 text-black text-sm px-2 py-2 rounded-l-md">
            <option>All</option>
          </select>
          <input
            type="text"
            placeholder="Search Amazon.in"
            className="flex-grow px-4 py-2 bg-amber-50 text-black focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="bg-[#FEBD69] px-4 py-2 rounded-r-md hover:bg-[#f3a847]">
            <FaSearch className="text-black" />
          </button>
        </form>

        <div className="hidden md:flex items-center gap-1 hover:border border-white px-1">
          <span className="text-sm">EN</span>
          <span className="text-xs">▼</span>
        </div>

        <div className="relative group">
          <Link to={isLoggedIn ? "/" : "/login"} className="hover:border border-white px-1">
            <p className="text-xs text-gray-300">Hello, {isLoggedIn ? 'User' : 'sign in'}</p>
            <p className="text-sm font-bold">Account & Lists</p>
          </Link>
        </div>

        <Link to="/orders" className="hidden md:block hover:border border-white px-1">
          <p className="text-xs text-gray-300">Returns</p>
          <p className="text-sm font-bold">& Orders</p>
        </Link>

        <Link to="/cart" className="flex items-center gap-1 hover:border border-white px-1 relative">
          <FaShoppingCart className="text-2xl" />
          <span className="absolute top-0 left-4 text-[#FEBD69] text-sm font-bold">
            {getCartCount()}
          </span>
          <span className="hidden md:inline text-sm font-bold">Cart</span>
        </Link>
      </div>

      {/* Bottom Navbar - Categories (Working Links) */}
      <div className="bg-[#232F3E] px-4 py-1 overflow-x-auto">
        <div className="flex items-center gap-4 text-sm min-w-max">
          <span className="font-bold">☰ All</span>
          <Link to="/category/bestsellers" className="hover:underline whitespace-nowrap">Bestsellers</Link>
          <Link to="/category/mobiles" className="hover:underline whitespace-nowrap">Mobiles</Link>
          <Link to="/category/todays-deals" className="hover:underline whitespace-nowrap">Today's Deals</Link>
          <Link to="/category/customer-service" className="hover:underline whitespace-nowrap">Customer Service</Link>
          <Link to="/category/new-releases" className="hover:underline whitespace-nowrap">New Releases</Link>
          <Link to="/category/prime" className="hover:underline whitespace-nowrap">Prime</Link>
          <Link to="/category/fashion" className="hover:underline whitespace-nowrap">Fashion</Link>
          <Link to="/category/electronics" className="hover:underline whitespace-nowrap">Electronics</Link>
          <Link to="/category/home-kitchen" className="hover:underline whitespace-nowrap">Home & Kitchen</Link>
          <Link to="/category/computers" className="hover:underline whitespace-nowrap">Computers</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar