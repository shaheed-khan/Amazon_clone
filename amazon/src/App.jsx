import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ToastNotification from './components/ToastNotification'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Cart from './pages/Cart'
import Address from './pages/Address'
import PaymentMethod from './pages/PaymentMethod'
import OrderConfirmation from './pages/OrderConfirmation'
import OrderPlaced from './pages/OrderPlaced'
import Orders from './pages/Orders'
import OrderDetails from './pages/OrderDetails'
import CategoryPage from './pages/CategoryPage'
import { useCart } from './context/CartContext'

function App() {
  const { toast, hideToast } = useCart()

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ToastNotification
        show={toast.show}
        message={toast.message}
        productName={toast.productName}
        onClose={hideToast}
      />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/address" element={<Address />} />
          <Route path="/payment-method" element={<PaymentMethod />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/order-placed" element={<OrderPlaced />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/order-details/:id" element={<OrderDetails />} />
          <Route path="/category/:category" element={<CategoryPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App