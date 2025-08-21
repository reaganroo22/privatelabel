'use client'
import { ShoppingBag, User, MapPin, Search } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [cartCount] = useState(3)

  return (
    <header className="bg-cream border-b border-primary-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary-900 text-cream text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>Same-Day Delivery Available</span>
            </div>
            <span>•</span>
            <span>Ready in 30 Minutes</span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Call: (555) 123-4567</span>
            <span>•</span>
            <span>25 Locations Across Mid-Atlantic</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-3xl font-display font-semibold text-primary-900">
              McDONOUGH
              <div className="border-b-2 border-sage w-full my-1"></div>
              <span className="text-xl">MARKET</span>
            </h1>
            <p className="text-primary-600 text-sm font-serif italic mt-1">Your Neighborhood, Elevated</p>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-primary-400" />
              <input
                type="text"
                placeholder="Search for quality products..."
                className="w-full pl-12 pr-4 py-3 border border-primary-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent bg-white"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-6">
            <button className="flex items-center space-x-2 text-primary-700 hover:text-primary-900 transition-colors">
              <User className="h-6 w-6" />
              <span className="font-medium">Account</span>
            </button>
            <button className="flex items-center space-x-2 text-primary-700 hover:text-primary-900 transition-colors relative">
              <ShoppingBag className="h-6 w-6" />
              <span className="font-medium">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-sage text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-primary-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-12 py-4">
            <a href="#" className="text-primary-900 font-medium hover:text-sage transition-colors border-b-2 border-sage pb-4">McDonough Selects</a>
            <a href="#" className="text-primary-700 font-medium hover:text-sage transition-colors pb-4">Home & Garden</a>
            <a href="#" className="text-primary-700 font-medium hover:text-sage transition-colors pb-4">Electronics</a>
            <a href="#" className="text-primary-700 font-medium hover:text-sage transition-colors pb-4">Everyday Essentials</a>
            <a href="#" className="text-primary-700 font-medium hover:text-sage transition-colors pb-4">Local Favorites</a>
            <a href="#" className="text-primary-700 font-medium hover:text-sage transition-colors pb-4">Personal Shopping</a>
          </div>
        </div>
      </nav>
    </header>
  )
}