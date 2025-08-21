'use client'
import { useState } from 'react'
import { X, Plus, Minus, Truck, Clock, MapPin } from 'lucide-react'

export default function Cart({ isOpen, onClose }) {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Premium Bamboo Kitchen Set",
      price: 189,
      originalPrice: 249,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "McDonough Selects",
      fastDelivery: true
    },
    {
      id: 2,
      name: "Smart Home Security Hub",
      price: 299,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1558002038-bb4237b54fd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Electronics",
      fastDelivery: true
    },
    {
      id: 3,
      name: "Artisan Coffee Starter Kit",
      price: 79,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1442975631115-c4f7b5d15545?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Everyday Essentials",
      fastDelivery: true
    }
  ])

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems(cartItems.filter(item => item.id !== id))
    } else {
      setCartItems(cartItems.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ))
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const savings = cartItems.reduce((sum, item) => {
    const saved = item.originalPrice ? (item.originalPrice - item.price) * item.quantity : 0
    return sum + saved
  }, 0)
  const delivery = subtotal >= 75 ? 0 : 9.99
  const tax = subtotal * 0.0875 // 8.75% tax
  const total = subtotal + delivery + tax

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
      <div className="bg-white w-full max-w-md h-full flex flex-col premium-shadow">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-primary-200">
          <h2 className="text-2xl font-display font-semibold text-primary-900">
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-primary-50 rounded-full transition-colors"
          >
            <X className="h-6 w-6 text-primary-700" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex space-x-4 p-4 bg-cream rounded-lg">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium text-primary-900 line-clamp-2">
                      {item.name}
                    </h3>
                    <p className="text-sm text-sage">{item.category}</p>
                    {item.fastDelivery && (
                      <span className="inline-block bg-primary-900 text-white text-xs px-2 py-1 rounded mt-1">
                        Ready in 30
                      </span>
                    )}
                  </div>
                  <button
                    onClick={() => updateQuantity(item.id, 0)}
                    className="text-primary-400 hover:text-primary-700 p-1"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border border-primary-300 flex items-center justify-center hover:bg-primary-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-full border border-primary-300 flex items-center justify-center hover:bg-primary-50"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    {item.originalPrice && (
                      <div className="text-sm text-primary-400 line-through">
                        ${(item.originalPrice * item.quantity).toFixed(2)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delivery Options */}
        <div className="p-6 border-t border-primary-200">
          <h3 className="font-display font-medium text-primary-900 mb-4">Delivery Options</h3>
          <div className="space-y-3">
            <label className="flex items-center p-3 border border-sage bg-sage/5 rounded-lg cursor-pointer">
              <input type="radio" name="delivery" defaultChecked className="mr-3" />
              <div className="flex items-center flex-1">
                <Clock className="h-5 w-5 text-sage mr-2" />
                <div>
                  <div className="font-medium text-primary-900">Ready in 30</div>
                  <div className="text-sm text-primary-600">Pickup from nearest store</div>
                </div>
              </div>
              <span className="font-semibold text-primary-900">Free</span>
            </label>
            
            <label className="flex items-center p-3 border border-primary-200 rounded-lg cursor-pointer hover:bg-primary-50">
              <input type="radio" name="delivery" className="mr-3" />
              <div className="flex items-center flex-1">
                <Truck className="h-5 w-5 text-primary-600 mr-2" />
                <div>
                  <div className="font-medium text-primary-900">Same-Day Delivery</div>
                  <div className="text-sm text-primary-600">By 6 PM today</div>
                </div>
              </div>
              <span className="font-semibold text-primary-900">
                {delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}
              </span>
            </label>

            <label className="flex items-center p-3 border border-primary-200 rounded-lg cursor-pointer hover:bg-primary-50">
              <input type="radio" name="delivery" className="mr-3" />
              <div className="flex items-center flex-1">
                <MapPin className="h-5 w-5 text-primary-600 mr-2" />
                <div>
                  <div className="font-medium text-primary-900">Scheduled Delivery</div>
                  <div className="text-sm text-primary-600">Choose your time</div>
                </div>
              </div>
              <span className="font-semibold text-primary-900">$4.99</span>
            </label>
          </div>
        </div>

        {/* Order Summary */}
        <div className="p-6 border-t border-primary-200 bg-primary-50">
          <div className="space-y-3 mb-4">
            <div className="flex justify-between">
              <span className="text-primary-700">Subtotal</span>
              <span className="text-primary-900">${subtotal.toFixed(2)}</span>
            </div>
            {savings > 0 && (
              <div className="flex justify-between text-sage">
                <span>You saved</span>
                <span>-${savings.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-primary-700">Delivery</span>
              <span className="text-primary-900">
                {delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-primary-700">Tax</span>
              <span className="text-primary-900">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-primary-200 pt-3">
              <div className="flex justify-between text-lg font-display font-semibold">
                <span className="text-primary-900">Total</span>
                <span className="text-primary-900">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {subtotal < 75 && (
            <div className="mb-4 p-3 bg-sage/10 rounded-lg">
              <p className="text-sm text-sage">
                Add ${(75 - subtotal).toFixed(2)} more for free same-day delivery
              </p>
            </div>
          )}

          <button className="w-full premium-button text-lg py-4">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}