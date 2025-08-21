import { Star, ShoppingCart } from 'lucide-react'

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
    description: "Eco-friendly bamboo utensils and cutting boards, curated for durability and style."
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
    description: "Easy-to-install security system that works with all your existing smart devices."
  },
  {
    id: 3,
    name: "Organic Cotton Bedding Set",
    category: "Home Essentials",
    price: 149,
    originalPrice: 199,
    rating: 5.0,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Best Seller",
    description: "Ultra-soft organic cotton sheets that get softer with every wash."
  },
  {
    id: 4,
    name: "Artisan Coffee Starter Kit",
    category: "Local Favorites",
    price: 79,
    rating: 4.7,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1442975631115-c4f7b5d15545?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    badge: "Local Partner",
    description: "Freshly roasted beans from our local roastery partner, plus premium brewing tools."
  }
]

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-semibold text-primary-900 mb-4">
            McDonough Selects
          </h2>
          <p className="text-xl text-primary-600 font-serif max-w-2xl mx-auto">
            Handpicked by our team of local experts. Every product tells a story of quality, 
            sustainability, and community connection.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="bg-white rounded-lg premium-shadow overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-sage text-white px-3 py-1 rounded-full text-sm font-medium">
                      {product.badge}
                    </span>
                  </div>
                  {/* Quick Add Button */}
                  <button className="absolute top-4 right-4 bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-primary-50">
                    <ShoppingCart className="h-5 w-5 text-primary-700" />
                  </button>
                </div>

                {/* Product Info */}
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

                  {/* Rating */}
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

                  {/* Price */}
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
                    <button className="bg-primary-900 text-white px-4 py-2 rounded-sm text-sm font-medium hover:bg-primary-800 transition-colors">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="premium-button-outline text-lg">
            View All McDonough Selects
          </button>
        </div>
      </div>
    </section>
  )
}