import React, { useState, useEffect } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const HeroCarousel = () => {
  // Banner images array - Multiple offers
  const banners = [
    {
      id: 1,
      image: "https://images-eu.ssl-images-amazon.com/images/G/31/img24/AmazonPay/Homepage/Hero_PC_BAU._SX3000_QL85_.jpg",
      title: "Financial Year End Sale",
      subtitle: "Up to 55% off on home essentials",
      cta: "Shop Now",
      bgColor: "from-blue-900/70 to-purple-900/70"
    },
    {
      id: 2,
      image: "https://images-eu.ssl-images-amazon.com/images/G/31/img23/Beauty/GW/PC_hero_1x._SY304_CB576317165_.jpg",
      title: "Beauty & Grooming",
      subtitle: "Starting ₹99 | Brands you love",
      cta: "Explore Now",
      bgColor: "from-pink-900/70 to-rose-900/70"
    },
    {
      id: 3,
      image: "https://images-eu.ssl-images-amazon.com/images/G/31/img20/Events/Holi2021/GW/PC_Hero_1x._SY304_CB660619521_.jpg",
      title: "Electronics Fest",
      subtitle: "Up to 40% off on laptops & accessories",
      cta: "Shop Electronics",
      bgColor: "from-cyan-900/70 to-teal-900/70"
    },
    {
      id: 4,
      image: "https://images-eu.ssl-images-amazon.com/images/G/31/img21/Wireless/Jupiter/GW/Jan24/D103857360_DesktopHero_3000x1200._CB582456309_.jpg",
      title: "Mobile Bonanza",
      subtitle: "Best prices on smartphones",
      cta: "View Deals",
      bgColor: "from-orange-900/70 to-red-900/70"
    },
    {
      id: 5,
      image: "https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Fashion/PC_Header_1._SY304_CB410616550_.jpg",
      title: "Fashion Sale",
      subtitle: "Min 50% off on winter collection",
      cta: "Shop Fashion",
      bgColor: "from-purple-900/70 to-indigo-900/70"
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto slide effect
  useEffect(() => {
    if (!isAutoPlaying) return
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
    }, 4000) // 4 seconds me change hoga

    return () => clearInterval(interval)
  }, [isAutoPlaying, banners.length])

  // Next slide function
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length)
    setIsAutoPlaying(false)
    // Auto-play restart after 5 seconds of manual interaction
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  // Previous slide function
  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  // Dot click function
  const goToSlide = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 5000)
  }

  return (
    <div className="relative w-full overflow-hidden group">
      {/* Carousel Container */}
      <div 
        className="relative w-full h-[200px] md:h-[280px] lg:h-[320px] xl:h-[360px] overflow-hidden"
      >
        {/* Images Container with Transition */}
        <div 
          className="flex transition-transform duration-500 ease-out h-full"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner.id} className="relative w-full flex-shrink-0 h-full">
              {/* Background Image */}
              <img 
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.src = 'https://placehold.co/1920x400/232F3E/FEBD69?text=Amazon+Special+Offer'
                }}
              />
              
              {/* Gradient Overlay for Text Readability */}
              <div className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor} opacity-60`}></div>
              
              {/* Text Content */}
              <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-12 lg:px-20">
                <div className="max-w-lg">
                  <h2 className="text-white text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 drop-shadow-lg">
                    {banner.title}
                  </h2>
                  <p className="text-white text-sm md:text-lg lg:text-xl mb-4 md:mb-6 drop-shadow-md">
                    {banner.subtitle}
                  </p>
                  <button className="bg-[#FEBD69] hover:bg-[#f3a847] text-black font-bold px-4 md:px-6 py-2 md:py-3 rounded-md transition-all duration-300 transform hover:scale-105 text-sm md:text-base">
                    {banner.cta} →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
        aria-label="Previous slide"
      >
        <FaChevronLeft className="text-sm md:text-lg" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 md:p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
        aria-label="Next slide"
      >
        <FaChevronRight className="text-sm md:text-lg" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 md:bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
              currentIndex === index
                ? 'bg-[#FEBD69] w-4 md:w-6'
                : 'bg-white/60 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Pause/Play Indicator (optional) */}
      {!isAutoPlaying && (
        <div className="absolute top-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
          Paused
        </div>
      )}
    </div>
  )
}

export default HeroCarousel