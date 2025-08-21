import { User, Clock, Package, Sparkles } from 'lucide-react'

const services = [
  {
    icon: User,
    title: "Personal Shopping",
    subtitle: "Your dedicated neighborhood expert",
    description: "Let our trained team curate products specifically for your family's needs. We know what works and what doesn't.",
    features: ["One-on-one consultation", "Custom product curation", "Regular preference updates", "Priority customer service"],
    price: "Free with $50+ order",
    cta: "Get Started"
  },
  {
    icon: Clock,
    title: "Ready in 30",
    subtitle: "Express pickup & same-day delivery",
    description: "Order by 2 PM for same-day delivery, or have your items ready for pickup in just 30 minutes.",
    features: ["30-minute pickup guarantee", "Same-day delivery available", "Text notifications", "Contactless options"],
    price: "Free delivery $75+",
    cta: "Order Now"
  },
  {
    icon: Package,
    title: "McDonough Concierge",
    subtitle: "White-glove product service",
    description: "From gift wrapping to installation, we handle the details so you can focus on what matters most.",
    features: ["Gift wrapping & cards", "Basic installation services", "Product setup assistance", "Returns handled for you"],
    price: "Starting at $15",
    cta: "Learn More"
  },
  {
    icon: Sparkles,
    title: "Seasonal Curation",
    subtitle: "Stay ahead of the trends",
    description: "Receive curated seasonal collections and exclusive first access to products perfect for your lifestyle.",
    features: ["Monthly curated boxes", "Early access to new arrivals", "Seasonal home refreshes", "Holiday planning assistance"],
    price: "$29/month",
    cta: "Subscribe"
  }
]

export default function Services() {
  return (
    <section className="py-20 premium-gradient">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-semibold text-primary-900 mb-4">
            Premium Services
          </h2>
          <p className="text-xl text-primary-600 font-serif max-w-3xl mx-auto">
            More than just shopping – we're your neighborhood partner for a more thoughtful, 
            convenient way to live well.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div key={index} className="bg-white rounded-lg p-8 premium-shadow hover:shadow-xl transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="bg-sage/10 p-3 rounded-lg flex-shrink-0">
                    <IconComponent className="h-8 w-8 text-sage" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-display font-semibold text-primary-900 mb-1">
                      {service.title}
                    </h3>
                    <p className="text-sage font-medium mb-3">{service.subtitle}</p>
                    <p className="text-primary-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-primary-700">
                          <div className="w-1.5 h-1.5 bg-sage rounded-full mr-3 flex-shrink-0"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-lg font-display font-semibold text-primary-900">
                          {service.price}
                        </span>
                      </div>
                      <button className="premium-button">
                        {service.cta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-lg p-12 premium-shadow max-w-4xl mx-auto">
            <h3 className="text-3xl font-display font-semibold text-primary-900 mb-4">
              Experience the McDonough Difference
            </h3>
            <p className="text-lg text-primary-600 font-serif mb-8 max-w-2xl mx-auto">
              Join thousands of families who've discovered a better way to shop. Quality products, 
              expert curation, and neighborhood service that actually cares.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="premium-button text-lg px-10">
                Start Shopping
              </button>
              <button className="premium-button-outline text-lg px-10">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}