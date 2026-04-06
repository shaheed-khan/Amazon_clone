import React, { createContext, useState, useContext, useEffect } from 'react'

// Context create karo
const CartContext = createContext()

// Custom hook for easy use
export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

// Provider component
export const CartProvider = ({ children }) => {
  // Local storage se cart load karo agar ho toh
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('amazon_cart')
    return savedCart ? JSON.parse(savedCart) : []
  })

  // Toast notification ke liye state
  const [toast, setToast] = useState({
    show: false,
    message: '',
    productName: ''
  })

  // Jab bhi cart change ho, local storage update karo
  useEffect(() => {
    localStorage.setItem('amazon_cart', JSON.stringify(cart))
  }, [cart])

  // Toast auto-hide karne ke liye
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '', productName: '' })
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [toast.show])

  // Cart mein item add karo with toast notification
  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      
      if (existingItem) {
        // Agar item pehle se hai toh quantity badhao
        const updatedCart = prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
        // Toast dikhao
        setToast({
          show: true,
          message: `Quantity updated! Now ${existingItem.quantity + 1} items in cart`,
          productName: product.name
        })
        return updatedCart
      } else {
        // Naya item add karo
        setToast({
          show: true,
          message: 'Item added to cart!',
          productName: product.name
        })
        return [...prevCart, { ...product, quantity: 1 }]
      }
    })
  }

  // Cart se item remove karo
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  // Item ki quantity update karo
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    )
  }

  // Cart clear karo (checkout ke baad)
  const clearCart = () => {
    setCart([])
  }

  // Total price calculate karo
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  // Cart mein total items count
  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0)
  }

  // Toast hide karne ka function
  const hideToast = () => {
    setToast({ show: false, message: '', productName: '' })
  }

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    toast,
    hideToast
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}