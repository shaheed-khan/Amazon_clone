
import { useCart } from '../context/CartContext'

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart()

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 border rounded-lg bg-white">
      <div className="w-32 h-32 flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover rounded-md"
        />
      </div>
      
      <div className="flex-grow">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-600 text-sm mt-1">{item.description}</p>
        <p className="text-[#FF9900] font-bold text-xl mt-2">${item.price}</p>
        
        <div className="flex items-center gap-3 mt-3">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition"
          >
            -
          </button>
          <span className="font-semibold w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-8 h-8 bg-gray-200 rounded-full hover:bg-gray-300 transition"
          >
            +
          </button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-4 text-red-500 hover:text-red-700 text-sm"
          >
            Remove
          </button>
        </div>
      </div>
      
      <div className="text-right">
        <p className="text-gray-500 text-sm">Total</p>
        <p className="text-xl font-bold text-[#FF9900]">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  )
}

export default CartItem