
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#232F3E] text-white mt-auto">
      {/* Back to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-[#37475A] py-3 text-sm hover:bg-[#485769] transition-colors"
      >
        Back to top
      </button>
      
      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <h3 className="font-bold mb-3">Get to Know Us</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link to="/about" className="hover:underline">About Us</Link></li>
              <li><Link to="/careers" className="hover:underline">Careers</Link></li>
              <li><Link to="/press" className="hover:underline">Press Releases</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-3">Connect with Us</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link to="/facebook" className="hover:underline">Facebook</Link></li>
              <li><Link to="/twitter" className="hover:underline">Twitter</Link></li>
              <li><Link to="/instagram" className="hover:underline">Instagram</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-3">Make Money with Us</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link to="/sell" className="hover:underline">Sell on Amazon</Link></li>
              <li><Link to="/affiliate" className="hover:underline">Affiliate Program</Link></li>
              <li><Link to="/advertise" className="hover:underline">Advertise Your Products</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-3">Let Us Help You</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><Link to="/covid" className="hover:underline">COVID-19 and Amazon</Link></li>
              <li><Link to="/returns" className="hover:underline">Returns Centre</Link></li>
              <li><Link to="/help" className="hover:underline">Help</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-400">
        <p>© 2024 Amazon Clone. All rights reserved. Made with ❤️ for learning</p>
      </div>
    </footer>
  )
}

export default Footer