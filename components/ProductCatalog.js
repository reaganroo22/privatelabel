'use client'
import { useState } from 'react'
import { Filter, Grid, List, Star, ShoppingCart, Heart } from 'lucide-react'

const categories = [
  { id: 'all', name: 'All Products', count: 156 },
  { id: 'selects', name: 'McDonough Selects', count: 24 },
  { id: 'home', name: 'Home & Garden', count: 67 },
  { id: 'electronics', name: 'Electronics', count: 43 },
  { id: 'essentials', name: 'Everyday Essentials', count: 22 },
]

const products = [
  {
    id: 1,
    name: "Premium Bamboo Kitchen Set",
    category: "McDonough Selects",
    price: 189,
    originalPrice: 249,
    rating: 4.9,
    reviews: 127,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Staff Pick",
    description: "Eco-friendly bamboo utensils and cutting boards, curated for durability and style.",
    inStock: true,
    fastDelivery: true
  },
  {
    id: 2,
    name: "Smart Home Security Hub",
    category: "Electronics",
    price: 299,
    rating: 4.8,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1558002038-bb4237b54fd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Local Favorite",
    description: "Easy-to-install security system that works with all your existing smart devices.",
    inStock: true,
    fastDelivery: true
  },
  {
    id: 3,
    name: "Organic Cotton Bedding Set",
    category: "Home & Garden",
    price: 149,
    originalPrice: 199,
    rating: 5.0,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Best Seller",
    description: "Ultra-soft organic cotton sheets that get softer with every wash.",
    inStock: true,
    fastDelivery: false
  },
  {
    id: 4,
    name: "Artisan Coffee Starter Kit",
    category: "Everyday Essentials",
    price: 79,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1442975631115-c4f7b5d15545?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Local Partner",
    description: "Freshly roasted beans from our local roastery partner, plus premium brewing tools.",
    inStock: true,
    fastDelivery: true
  },
  {
    id: 5,
    name: "Designer Ceramic Planter Set",
    category: "Home & Garden",
    price: 124,
    rating: 4.6,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "New Arrival",
    description: "Handcrafted ceramic planters perfect for indoor herbs and succulents.",
    inStock: true,
    fastDelivery: true
  },
  {
    id: 6,
    name: "Wireless Charging Station",
    category: "Electronics",
    price: 89,
    originalPrice: 119,
    rating: 4.4,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1609592888397-8b01ee1de154?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Sale",
    description: "Charges up to 3 devices simultaneously with fast-charging technology.",
    inStock: false,
    fastDelivery: false
  }
]

export default function ProductCatalog() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('featured')

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => {
        const categoryMap = {
          'selects': 'McDonough Selects',
          'home': 'Home & Garden',
          'electronics': 'Electronics',
          'essentials': 'Everyday Essentials'
        }
        return product.category === categoryMap[selectedCategory]
      })

  return (
    <div className="py-8 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-display font-semibold text-primary-900 mb-4">
            Curated Products
          </h1>
          <p className="text-lg text-primary-600 font-serif">
            Every item personally selected by our team of local experts
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Categories & Filters */}
          <div className="lg:w-1/4 space-y-6">
            {/* Categories */}
            <div className="bg-white rounded-lg p-6 premium-shadow">
              <h3 className="font-display font-semibold text-primary-900 mb-4">Categories</h3>
              <ul className="space-y-2">
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left p-3 rounded-sm transition-colors flex justify-between items-center ${
                        selectedCategory === category.id
                          ? 'bg-sage text-white'
                          : 'hover:bg-primary-50 text-primary-700'
                      }`}
                    >
                      <span>{category.name}</span>
                      <span className="text-sm opacity-75">({category.count})</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg p-6 premium-shadow">
              <h3 className="font-display font-semibold text-primary-900 mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </h3>
              
              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-primary-800 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">Under $50</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">$50 - $100</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">$100 - $200</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">$200+</span>
                  </label>
                </div>
              </div>

              {/* Availability */}
              <div className="mb-6">
                <h4 className="font-medium text-primary-800 mb-3">Availability</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">In Stock</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">Ready in 30 mins</span>
                  </label>
                </div>
              </div>

              {/* Special Tags */}
              <div>
                <h4 className="font-medium text-primary-800 mb-3">Special Features</h4>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">Staff Pick</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">Local Partner</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span className="text-primary-700">Best Seller</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            {/* Toolbar */}
            <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg premium-shadow">
              <div className="flex items-center space-x-4">
                <span className="text-primary-700">
                  Showing {filteredProducts.length} products
                </span>
              </div>
              
              <div className="flex items-center space-x-4">
                {/* Sort Dropdown */}
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-primary-300 rounded-sm px-3 py-2 text-primary-700 focus:outline-none focus:ring-2 focus:ring-sage"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="newest">Newest</option>
                </select>

                {/* View Toggle */}
                <div className="flex bg-primary-100 rounded-sm">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-sm transition-colors ${
                      viewMode === 'grid' ? 'bg-sage text-white' : 'text-primary-700'
                    }`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-sm transition-colors ${
                      viewMode === 'list' ? 'bg-sage text-white' : 'text-primary-700'
                    }`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {filteredProducts.map((product) => (
                <div key={product.id} className={viewMode === 'grid' 
                  ? "group cursor-pointer" 
                  : "bg-white rounded-lg premium-shadow p-6 flex items-center space-x-6"
                }>
                  {viewMode === 'grid' ? (
                    // Grid View
                    <div className="bg-white rounded-lg premium-shadow overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      <div className="relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-sage text-white px-3 py-1 rounded-full text-sm font-medium">
                            {product.badge}
                          </span>
                        </div>
                        <button className="absolute top-4 right-4 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary-50">
                          <Heart className="h-5 w-5 text-primary-700" />
                        </button>
                        {product.fastDelivery && (
                          <div className="absolute bottom-4 left-4">
                            <span className="bg-primary-900 text-white px-2 py-1 rounded text-xs font-medium">
                              Ready in 30
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="p-6">
                        <div className="mb-2">
                          <span className="text-sage text-sm font-medium">{product.category}</span>
                        </div>
                        <h3 className="font-display font-medium text-primary-900 mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="text-primary-600 text-sm mb-4 line-clamp-2">
                          {product.description}
                        </p>

                        <div className="flex items-center mb-4">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-primary-600 ml-2">
                            {product.rating} ({product.reviews})
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-2xl font-display font-semibold text-primary-900">
                              ${product.price}
                            </span>
                            {product.originalPrice && (
                              <span className="text-primary-400 line-through ml-2">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                          <button 
                            className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                              product.inStock 
                                ? 'bg-primary-900 text-white hover:bg-primary-800' 
                                : 'bg-primary-200 text-primary-500 cursor-not-allowed'
                            }`}
                            disabled={!product.inStock}
                          >
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // List View
                    <>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-32 h-32 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <span className="text-sage text-sm font-medium">{product.category}</span>
                            <h3 className="text-xl font-display font-medium text-primary-900">
                              {product.name}
                            </h3>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="bg-sage text-white px-3 py-1 rounded-full text-sm font-medium">
                              {product.badge}
                            </span>
                            {product.fastDelivery && (
                              <span className="bg-primary-900 text-white px-2 py-1 rounded text-xs">
                                Ready in 30
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-primary-600 mb-4">{product.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                                />
                              ))}
                              <span className="text-sm text-primary-600 ml-2">
                                {product.rating} ({product.reviews})
                              </span>
                            </div>
                            <div>
                              <span className="text-2xl font-display font-semibold text-primary-900">
                                ${product.price}
                              </span>
                              {product.originalPrice && (
                                <span className="text-primary-400 line-through ml-2">
                                  ${product.originalPrice}
                                </span>
                              )}
                            </div>
                          </div>
                          <button 
                            className={`px-6 py-2 rounded-sm font-medium transition-colors ${
                              product.inStock 
                                ? 'bg-primary-900 text-white hover:bg-primary-800' 
                                : 'bg-primary-200 text-primary-500 cursor-not-allowed'
                            }`}
                            disabled={!product.inStock}
                          >
                            {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}