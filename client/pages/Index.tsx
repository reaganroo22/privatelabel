import React from 'react';

export default function Index() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#faf9f6', fontFamily: 'Inter, sans-serif' }}>
      {/* Top Banner */}
      <div style={{ 
        backgroundColor: '#2c3e35', 
        padding: '12px 16px', 
        color: '#faf9f6',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ color: '#9caf88', fontWeight: '600' }}>
            Same-Day Delivery • Ready in 30 Minutes
          </span>
          <span style={{ flex: 1, padding: '0 20px' }}>
            🏆 Voted "Best Neighborhood Market" 3 Years Running • Premium Quality, Local Heart • McDonough Selects Now Available
          </span>
          <span style={{ color: '#9caf88', fontWeight: '700' }}>
            SHOP NOW
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(44, 62, 53, 0.7) 0%, rgba(156, 175, 136, 0.3) 100%), url("https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-4.0.3&auto=format&fit=crop&w=3840&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        height: '110vh',
        minHeight: '800px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating particles effect */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          overflow: 'hidden',
          pointerEvents: 'none'
        }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} style={{
              position: 'absolute',
              width: `${20 + i * 10}px`,
              height: `${20 + i * 10}px`,
              backgroundColor: 'rgba(156, 175, 136, 0.1)',
              borderRadius: '50%',
              top: `${20 + i * 15}%`,
              left: `${10 + i * 15}%`,
              animation: `float ${3 + i}s ease-in-out infinite`,
              backdropFilter: 'blur(1px)'
            }} />
          ))}
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          {/* Logo */}
          <div style={{ 
            marginBottom: '60px',
            animation: 'fadeInUp 1s ease-out'
          }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '24px',
              padding: '40px 60px',
              marginBottom: '32px',
              display: 'inline-block'
            }}>
              <h1 style={{ 
                fontSize: '64px', 
                fontWeight: '800', 
                color: 'white', 
                marginBottom: '12px',
                letterSpacing: '0.02em',
                textShadow: '0 4px 20px rgba(0,0,0,0.3)'
              }}>
                McDONOUGH
              </h1>
              <div style={{ 
                width: '140px', 
                height: '3px', 
                background: 'linear-gradient(90deg, #9caf88 0%, rgba(156, 175, 136, 0.3) 100%)',
                margin: '16px auto',
                borderRadius: '2px'
              }}></div>
              <h2 style={{ 
                fontSize: '36px', 
                fontWeight: '700', 
                color: 'white',
                letterSpacing: '0.15em',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)'
              }}>
                MARKET
              </h2>
            </div>
            <p style={{ 
              color: 'rgba(255, 255, 255, 0.95)', 
              fontSize: '22px', 
              fontStyle: 'italic', 
              fontWeight: '300',
              letterSpacing: '0.5px',
              textShadow: '0 2px 10px rgba(0,0,0,0.3)'
            }}>
              Your Neighborhood, Elevated
            </p>
          </div>

          {/* Hero Content */}
          <h1 style={{
            fontSize: '58px',
            fontWeight: '800',
            color: 'white',
            marginBottom: '32px',
            lineHeight: '1.1',
            maxWidth: '900px',
            margin: '0 auto 32px auto',
            textShadow: '0 4px 20px rgba(0,0,0,0.4)',
            letterSpacing: '-0.02em'
          }}>
            Premium McDonough Private Label & Curated Essentials
          </h1>
          
          <p style={{
            color: 'rgba(255, 255, 255, 0.9)',
            fontSize: '22px',
            marginBottom: '48px',
            maxWidth: '700px',
            margin: '0 auto 48px auto',
            fontWeight: '300',
            lineHeight: '1.7',
            textShadow: '0 2px 10px rgba(0,0,0,0.3)'
          }}>
            Discover our exclusive McDonough home goods collection alongside carefully selected products from trusted partners. Every item reflects our commitment to quality, sustainability, and exceptional value.
          </p>

          {/* Buttons */}
          <div style={{ 
            display: 'flex', 
            gap: '20px', 
            justifyContent: 'center', 
            flexWrap: 'wrap',
            marginBottom: '60px'
          }}>
            <button style={{
              backgroundColor: '#9caf88',
              color: 'white',
              padding: '18px 48px',
              borderRadius: '16px',
              border: 'none',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              boxShadow: '0 8px 32px rgba(156, 175, 136, 0.3)',
              backdropFilter: 'blur(10px)',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
              e.currentTarget.style.boxShadow = '0 16px 48px rgba(156, 175, 136, 0.4)';
              e.currentTarget.style.backgroundColor = '#7a8f6e';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(156, 175, 136, 0.3)';
              e.currentTarget.style.backgroundColor = '#9caf88';
            }}
            >
              Shop McDonough Selects
            </button>
            
            <button style={{
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              padding: '16px 46px',
              borderRadius: '16px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              letterSpacing: '0.5px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            }}
            >
              Personal Shopping
            </button>
          </div>

          {/* Trust indicators */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '40px',
            flexWrap: 'wrap',
            opacity: 0.9
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>🏆</div>
              <div style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>3 Years Running</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>Best Neighborhood Market</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚡</div>
              <div style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>30 Minutes</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>Ready for Pickup</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>💚</div>
              <div style={{ color: 'white', fontSize: '14px', fontWeight: '600' }}>Local First</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px' }}>Community Focused</div>
            </div>
          </div>
        </div>
      </div>

      {/* Service Options */}
      <div style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '32px' 
        }}>
          {/* Ready in 30 */}
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '32px',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(44, 62, 53, 0.1)',
              marginBottom: '16px',
              transition: 'all 0.3s ease'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#9caf88',
                borderRadius: '50%',
                margin: '0 auto 16px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '24px',
                fontWeight: '600'
              }}>
                30
              </div>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e35', marginBottom: '8px' }}>
              Ready in 30
            </h3>
            <p style={{ color: '#5f7257' }}>Quick pickup guarantee</p>
          </div>

          {/* Same-Day Delivery */}
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '32px',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(44, 62, 53, 0.1)',
              marginBottom: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#9caf88',
                borderRadius: '50%',
                margin: '0 auto 16px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                🚚
              </div>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e35', marginBottom: '8px' }}>
              Same-Day Delivery
            </h3>
            <p style={{ color: '#5f7257' }}>Free on orders $75+</p>
          </div>

          {/* Personal Shopping */}
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '32px',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(44, 62, 53, 0.1)',
              marginBottom: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#9caf88',
                borderRadius: '50%',
                margin: '0 auto 16px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                👤
              </div>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e35', marginBottom: '8px' }}>
              Personal Shopping
            </h3>
            <p style={{ color: '#5f7257' }}>Curated just for you</p>
          </div>

          {/* Local First */}
          <div style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{
              backgroundColor: 'white',
              padding: '32px',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgba(44, 62, 53, 0.1)',
              marginBottom: '16px'
            }}>
              <div style={{
                width: '64px',
                height: '64px',
                backgroundColor: '#9caf88',
                borderRadius: '50%',
                margin: '0 auto 16px auto',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '20px',
                fontWeight: '600'
              }}>
                💚
              </div>
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#2c3e35', marginBottom: '8px' }}>
              Local First
            </h3>
            <p style={{ color: '#5f7257' }}>Community partnerships</p>
          </div>
        </div>
      </div>

      {/* McDonough Selects */}
      <div style={{ padding: '80px 20px', backgroundColor: 'white' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              marginBottom: '24px' 
            }}>
              <div style={{ width: '80px', height: '1px', backgroundColor: '#dfe8e1', marginRight: '16px' }}></div>
              <div style={{
                width: '30px',
                height: '30px',
                backgroundColor: '#9caf88',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '600'
              }}>
                ⭐
              </div>
              <div style={{ width: '80px', height: '1px', backgroundColor: '#dfe8e1', marginLeft: '16px' }}></div>
            </div>
            <h2 style={{ 
              fontSize: '48px', 
              fontWeight: '700', 
              color: '#2c3e35', 
              marginBottom: '16px' 
            }}>
              McDonough Selects
            </h2>
            <p style={{ 
              fontSize: '20px', 
              color: '#5f7257', 
              maxWidth: '600px', 
              margin: '0 auto',
              lineHeight: '1.6'
            }}>
              Handpicked by our team of local experts. Every product tells a story of quality, sustainability, and community connection.
            </p>
          </div>

          {/* Products Grid */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '40px',
            marginBottom: '60px'
          }}>
            {[
              {
                image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "McDonough Premium Bamboo Kitchen Set",
                description: "Our signature eco-friendly bamboo collection featuring precision-cut boards and ergonomic utensils",
                price: "$189",
                originalPrice: "$249",
                badge: "McDonough Original",
                rating: 4.9,
                reviews: 127,
                isPrivateLabel: true
              },
              {
                image: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "Smart Home Security Hub", 
                description: "Advanced wireless security system with 24/7 monitoring and smartphone integration",
                price: "$299",
                badge: "Tech Partner",
                rating: 4.8,
                reviews: 89,
                isPrivateLabel: false
              },
              {
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "McDonough Organic Cotton Bedding",
                description: "Luxuriously soft GOTS-certified organic cotton sheets in our exclusive weave pattern",
                price: "$149",
                originalPrice: "$199",
                badge: "McDonough Original",
                rating: 5.0,
                reviews: 234,
                isPrivateLabel: true
              },
              {
                image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "Artisan Coffee Starter Kit",
                description: "Premium pour-over essentials with locally roasted single-origin beans and ceramic dripper",
                price: "$79",
                badge: "Local Roaster",
                rating: 4.7,
                reviews: 156,
                isPrivateLabel: false
              },
              {
                image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "McDonough Designer Ceramic Planters",
                description: "Hand-thrown ceramic planters in our signature glazes, perfect for creating indoor gardens",
                price: "$124",
                originalPrice: "$165",
                badge: "McDonough Original",
                rating: 4.6,
                reviews: 78,
                isPrivateLabel: true
              },
              {
                image: "https://images.unsplash.com/photo-1609592888397-8b01ee1de154?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
                title: "McDonough Wireless Charging Station",
                description: "Sleek walnut and aluminum design charges multiple devices with our proprietary fast-charge technology",
                price: "$89",
                originalPrice: "$119",
                badge: "McDonough Original",
                rating: 4.4,
                reviews: 92,
                isPrivateLabel: true
              }
            ].map((product, index) => (
              <div key={index} style={{ cursor: 'pointer' }}>
                <div style={{
                  backgroundColor: 'white',
                  borderRadius: '16px',
                  boxShadow: '0 8px 32px rgba(44, 62, 53, 0.08)',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  border: '1px solid rgba(156, 175, 136, 0.1)',
                  position: 'relative'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = '0 24px 48px rgba(44, 62, 53, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(44, 62, 53, 0.08)';
                }}
                >
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={product.image}
                      alt={product.title}
                      style={{
                        width: '100%',
                        height: '280px',
                        objectFit: 'cover',
                        transition: 'transform 0.6s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      top: '20px',
                      left: '20px'
                    }}>
                      <span style={{
                        backgroundColor: product.isPrivateLabel ? '#2c3e35' : '#9caf88',
                        color: 'white',
                        padding: '6px 16px',
                        borderRadius: '24px',
                        fontSize: '13px',
                        fontWeight: '600',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        boxShadow: product.isPrivateLabel 
                          ? '0 4px 12px rgba(44, 62, 53, 0.4)' 
                          : '0 4px 12px rgba(156, 175, 136, 0.3)'
                      }}>
                        {product.badge}
                      </span>
                    </div>
                    
                    {/* Premium quality indicator */}
                    <div style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      width: '36px',
                      height: '36px',
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      backdropFilter: 'blur(10px)'
                    }}>
                      ✨
                    </div>
                  </div>

                  <div style={{ padding: '32px 28px' }}>
                    <div style={{ marginBottom: '12px' }}>
                      <span style={{
                        fontSize: '12px',
                        fontWeight: '600',
                        color: product.isPrivateLabel ? '#2c3e35' : '#9caf88',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                      }}>
                        {product.isPrivateLabel ? 'McDonough Private Label' : 'McDonough Selects'}
                      </span>
                    </div>
                    
                    <h3 style={{
                      fontSize: '20px',
                      fontWeight: '700',
                      color: '#2c3e35',
                      marginBottom: '12px',
                      lineHeight: '1.3'
                    }}>
                      {product.title}
                    </h3>
                    
                    <p style={{
                      fontSize: '14px',
                      color: '#5f7257',
                      lineHeight: '1.5',
                      marginBottom: '20px',
                      minHeight: '42px'
                    }}>
                      {product.description}
                    </p>
                    
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginBottom: '24px',
                      gap: '8px'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        {Array.from({ length: 5 }, (_, i) => (
                          <span key={i} style={{ 
                            color: i < Math.floor(product.rating) ? '#fbbf24' : '#e5e7eb',
                            fontSize: '16px'
                          }}>★</span>
                        ))}
                      </div>
                      <span style={{ 
                        fontSize: '14px', 
                        fontWeight: '600',
                        color: '#2c3e35' 
                      }}>
                        {product.rating}
                      </span>
                      <span style={{ 
                        fontSize: '13px', 
                        color: '#9ca3af'
                      }}>
                        ({product.reviews})
                      </span>
                    </div>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '24px'
                    }}>
                      <div>
                        <span style={{
                          fontSize: '28px',
                          fontWeight: '800',
                          color: '#2c3e35'
                        }}>
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span style={{
                            color: '#9ca3af',
                            textDecoration: 'line-through',
                            marginLeft: '12px',
                            fontSize: '18px'
                          }}>
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                      {product.originalPrice && (
                        <div style={{
                          backgroundColor: '#fef3cd',
                          color: '#92400e',
                          padding: '4px 8px',
                          borderRadius: '8px',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}>
                          Save ${parseInt(product.originalPrice.replace('$','')) - parseInt(product.price.replace('$',''))}
                        </div>
                      )}
                    </div>

                    <button style={{
                      backgroundColor: '#2c3e35',
                      color: 'white',
                      padding: '14px 24px',
                      borderRadius: '12px',
                      border: 'none',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      width: '100%',
                      transition: 'all 0.3s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#3f4c3b';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(44, 62, 53, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#2c3e35';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <button className="premium-button-outline" style={{ fontSize: '18px', padding: '16px 40px' }}>
              View All McDonough Selects
            </button>
          </div>
        </div>
      </div>

      {/* Experience Section */}
      <div style={{ padding: '80px 20px', background: 'linear-gradient(135deg, #faf9f6 0%, #f1f5f2 100%)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            backgroundColor: '#f8faf9',
            borderRadius: '16px',
            padding: '48px'
          }}>
            <h2 style={{
              fontSize: '40px',
              fontWeight: '700',
              color: '#2c3e35',
              marginBottom: '24px'
            }}>
              Experience the McDonough Difference
            </h2>
            <p style={{
              fontSize: '20px',
              color: '#5f7257',
              marginBottom: '40px',
              lineHeight: '1.6'
            }}>
              Join thousands of families who've discovered a better way to shop. Quality products, expert curation, and neighborhood service that actually cares.
            </p>
            <div style={{ 
              display: 'flex', 
              gap: '24px', 
              justifyContent: 'center',
              flexWrap: 'wrap'
            }}>
              <button className="premium-button" style={{ fontSize: '18px', padding: '16px 40px' }}>
                Start Shopping
              </button>
              <button className="premium-button-outline" style={{ fontSize: '18px', padding: '14px 38px' }}>
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}