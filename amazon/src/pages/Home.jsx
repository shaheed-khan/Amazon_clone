import React from 'react'
import CategoryRow from '../components/CategoryRow'
import HeroCarousel from '../components/HeroCarousel'
import { products } from '../data/products'

const Home = () => {
  // Filter products by category
  const menProducts = products.filter(p => p.category === 'men')
  const womenProducts = products.filter(p => p.category === 'women')
  const electronicsProducts = products.filter(p => p.category === 'electronics')
  const homeProducts = products.filter(p => p.category === 'home')
  const bestsellers = products.filter(p => p.category === 'bestseller')
  
  return (
    <div>
      {/* Hero Carousel Section - Sliding Banners */}
      <HeroCarousel />
      
      {/* Products Container */}
      <div className="container mx-auto px-3 md:px-4 -mt-8 md:-mt-12 lg:-mt-16 relative z-10">
        {/* Bestsellers Row */}
        {bestsellers.length > 0 && (
          <CategoryRow 
            title="🔥 Bestselling mobile accessories" 
            products={bestsellers}
          />
        )}
        
        {/* Men's Collection */}
        {menProducts.length > 0 && (
          <CategoryRow 
            title="👔 Men's Fashion - Up to 55% off" 
            products={menProducts}
          />
        )}
        
        {/* Women's Collection */}
        {womenProducts.length > 0 && (
          <CategoryRow 
            title="👗 Women's Collection - Wide Selection" 
            products={womenProducts}
          />
        )}
        
        {/* Electronics */}
        {electronicsProducts.length > 0 && (
          <CategoryRow 
            title="📱 Electronics - Top Brands" 
            products={electronicsProducts}
          />
        )}
        
        {/* Home & Kitchen */}
        {homeProducts.length > 0 && (
          <CategoryRow 
            title="🏠 Appliances for your home - Revamp your home in style" 
            products={homeProducts}
          />
        )}
        
        {/* Special Deal Row */}
        <div className="my-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-xl font-bold text-orange-700">Financial Year End Sale</h2>
              <p className="text-gray-600">Starting ₹49 | Deals on home essentials</p>
            </div>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors">
              Shop Now →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home