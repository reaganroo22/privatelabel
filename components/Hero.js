import { ArrowRight, Clock, Truck, Heart } from 'lucide-react'

export default function Hero() {
  return (
    <section className="premium-gradient py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-5xl font-display font-semibold text-primary-900 leading-tight mb-6">
                Curated for 
                <span className="block text-sage">Busy Families</span>
                Who Value Quality
              </h2>
              <p className="text-xl text-primary-600 leading-relaxed font-serif">
                We do the homework on what's worth buying, so you can spend time on what matters most. 
                Premium products, neighborhood heart, delivered to your door.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="premium-button flex items-center justify-center space-x-2 text-lg">
                <span>Shop Local Favorites</span>
                <ArrowRight className="h-5 w-5" />
              </button>
              <button className="premium-button-outline flex items-center justify-center space-x-2 text-lg">
                <span>Personal Shopping</span>
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg premium-shadow mb-3 inline-block">
                  <Clock className="h-8 w-8 text-sage mx-auto" />
                </div>
                <h3 className="font-display font-medium text-primary-900">Ready in 30</h3>
                <p className="text-sm text-primary-600">Quick pickup</p>
              </div>
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg premium-shadow mb-3 inline-block">
                  <Truck className="h-8 w-8 text-sage mx-auto" />
                </div>
                <h3 className="font-display font-medium text-primary-900">Same Day</h3>
                <p className="text-sm text-primary-600">Free delivery $75+</p>
              </div>
              <div className="text-center">
                <div className="bg-white p-4 rounded-lg premium-shadow mb-3 inline-block">
                  <Heart className="h-8 w-8 text-sage mx-auto" />
                </div>
                <h3 className="font-display font-medium text-primary-900">Local First</h3>
                <p className="text-sm text-primary-600">Community focused</p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="bg-white p-8 rounded-lg premium-shadow">
              <img
                src="https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Curated home goods and electronics"
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-sage text-white px-3 py-1 rounded-full text-sm font-medium">
                  McDonough Certified
                </div>
              </div>
            </div>
            
            {/* Floating Quality Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg premium-shadow max-w-xs">
              <h4 className="font-display font-medium text-primary-900 mb-2">Quality Guarantee</h4>
              <p className="text-sm text-primary-600 leading-relaxed">
                Every product is personally tested by our team of local experts before we add it to our collection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}