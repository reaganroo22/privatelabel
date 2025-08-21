import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-primary-900 text-cream">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-display font-semibold mb-2">
              McDONOUGH
              <div className="border-b border-sage w-full my-1"></div>
              MARKET
            </h3>
            <p className="text-primary-200 font-serif italic mb-6">Your Neighborhood, Elevated</p>
            <p className="text-primary-300 mb-6 leading-relaxed">
              Serving the Mid-Atlantic region with curated quality products, premium services, 
              and genuine neighborhood care since 2019.
            </p>
            <div className="flex space-x-4">
              <button className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </button>
              <button className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </button>
              <button className="bg-primary-800 p-2 rounded-full hover:bg-primary-700 transition-colors">
                <Twitter className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Shop Section */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Shop</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">McDonough Selects</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Home & Garden</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Electronics</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Everyday Essentials</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Local Favorites</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Gift Cards</a></li>
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Personal Shopping</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Same-Day Delivery</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Ready in 30</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">McDonough Concierge</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Seasonal Curation</a></li>
              <li><a href="#" className="text-primary-300 hover:text-cream transition-colors">Installation Services</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-sage mt-1 flex-shrink-0" />
                <div>
                  <p className="text-primary-200 font-medium">25 Locations</p>
                  <p className="text-primary-300 text-sm">Mid-Atlantic Region</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-sage flex-shrink-0" />
                <div>
                  <p className="text-primary-200">(555) 123-4567</p>
                  <p className="text-primary-300 text-sm">Mon-Sat 7AM-9PM</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-sage flex-shrink-0" />
                <div>
                  <p className="text-primary-200">hello@mcdonoughmarket.com</p>
                  <p className="text-primary-300 text-sm">We'll respond within 2 hours</p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-primary-800">
              <h5 className="font-medium text-primary-200 mb-2">Stay Updated</h5>
              <div className="flex">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="flex-1 px-3 py-2 bg-primary-800 border border-primary-700 rounded-l-sm text-cream placeholder-primary-400 focus:outline-none focus:ring-1 focus:ring-sage"
                />
                <button className="bg-sage px-4 py-2 rounded-r-sm font-medium hover:bg-sage/90 transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-6 text-primary-300 text-sm">
            <p>&copy; 2024 McDonough Market. All rights reserved.</p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-cream transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-cream transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-cream transition-colors">Accessibility</a>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            <p className="text-primary-300 text-sm">
              Proudly serving the Mid-Atlantic community since 2019
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}