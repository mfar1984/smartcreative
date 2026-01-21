"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../home-dark.css";
import { useState } from "react";

export default function ShopPage() {
  const [cart, setCart] = useState(0);

  const products = [
    {
      id: 1,
      name: 'Custom Event T-Shirt',
      category: 'Apparel',
      price: 45,
      desc: 'High-quality cotton t-shirt with custom event branding',
      color: '#00ffff',
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Premium Tote Bag',
      category: 'Accessories',
      price: 35,
      desc: 'Durable canvas tote bag perfect for events and conferences',
      color: '#ff00ff'
    },
    {
      id: 3,
      name: 'Branded Water Bottle',
      category: 'Accessories',
      price: 28,
      desc: 'Stainless steel water bottle with laser engraving',
      color: '#ffff00',
      badge: 'Eco-Friendly'
    },
    {
      id: 4,
      name: 'Corporate Gift Set',
      category: 'Gifts',
      price: 150,
      desc: 'Premium gift set including notebook, pen, and power bank',
      color: '#00ff88'
    },
    {
      id: 5,
      name: 'Event Lanyard & ID Holder',
      category: 'Accessories',
      price: 15,
      desc: 'Custom printed lanyard with detachable ID holder',
      color: '#ff9500'
    },
    {
      id: 6,
      name: 'Promotional Notebook',
      category: 'Stationery',
      price: 25,
      desc: 'A5 hardcover notebook with custom branding',
      color: '#4d9aff'
    }
  ];

  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Shop */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative'}}>
          <div className="container" style={{position: 'relative', zIndex: 2}}>
            <div className="row align-items-center">
              <div className="col-lg-6" data-aos="fade-right">
                <div style={{marginBottom: '2rem'}}>
                  <span style={{
                    background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                    padding: '10px 25px',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#000',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    display: 'inline-block'
                  }}>
                    Merchandise Store
                  </span>
                </div>
                <h1 style={{
                  fontSize: '64px',
                  fontWeight: '900',
                  color: '#fff',
                  marginBottom: '1.5rem',
                  lineHeight: '1.1'
                }}>
                  Premium Event <br/>
                  <span style={{
                    background: 'linear-gradient(135deg, #ffff00, #ff9500, #ff0099)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>Merchandise</span>
                </h1>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', lineHeight: '1.8'}}>
                  Quality promotional products, corporate gifts, and event merchandise. Customizable branding options available for bulk orders.
                </p>
                <div className="d-flex gap-3 align-items-center mb-4">
                  <a href="#products" style={{
                    padding: '15px 40px',
                    background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                    borderRadius: '30px',
                    color: '#000',
                    textDecoration: 'none',
                    fontWeight: '800',
                    fontSize: '16px',
                    boxShadow: '0 15px 40px rgba(255,255,0,0.4)'
                  }}>
                    Browse Products
                  </a>
                  <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    padding: '15px 25px',
                    borderRadius: '30px',
                    border: '1px solid rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <i className="bi bi-cart3" style={{fontSize: '20px', color: '#ffff00'}}></i>
                    <span style={{color: '#fff', fontWeight: '600'}}>{cart} Items</span>
                  </div>
                </div>
                <div className="row g-3">
                  {[
                    {icon: 'bi-patch-check-fill', text: 'Quality Guaranteed'},
                    {icon: 'bi-truck', text: 'Fast Delivery'},
                    {icon: 'bi-pencil-square', text: 'Custom Branding'}
                  ].map((feature, index) => (
                    <div key={index} className="col-auto">
                      <div style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
                        <i className={`bi ${feature.icon}`} style={{fontSize: '20px', color: '#ffff00'}}></i>
                        <span style={{color: 'rgba(255,255,255,0.9)', fontSize: '14px', fontWeight: '600'}}>{feature.text}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div className="row g-4">
                  {[
                    {icon: 'bi-gift-fill', label: 'Corporate Gifts', count: '50+', color: '#ffff00'},
                    {icon: 'bi-bag-fill', label: 'Event Merch', count: '100+', color: '#ff9500'},
                    {icon: 'bi-printer-fill', label: 'Print Materials', count: '200+', color: '#ff00ff'}
                  ].map((stat, index) => (
                    <div key={index} className="col-6">
                      <div style={{
                        background: `${stat.color}15`,
                        padding: '2rem',
                        borderRadius: '20px',
                        border: `2px solid ${stat.color}50`,
                        textAlign: 'center'
                      }}>
                        <i className={`bi ${stat.icon}`} style={{fontSize: '48px', color: stat.color, marginBottom: '1rem', display: 'block'}}></i>
                        <h3 style={{fontSize: '32px', fontWeight: '900', color: stat.color, marginBottom: '0.5rem'}}>{stat.count}</h3>
                        <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '14px', marginBottom: '0'}}>{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Categories */}
        <section className="section dark-background">
          <div className="container">
            <div className="d-flex gap-3 justify-content-center flex-wrap mb-5" data-aos="fade-up">
              {['All Products', 'Apparel', 'Accessories', 'Stationery', 'Gifts'].map((cat, index) => (
                <button key={index} style={{
                  padding: '12px 30px',
                  background: index === 0 ? 'linear-gradient(135deg, #ffff00, #ff9500)' : 'rgba(255,255,255,0.05)',
                  border: index === 0 ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '25px',
                  color: index === 0 ? '#000' : '#fff',
                  fontSize: '14px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}>
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section id="products" className="section dark-background" style={{paddingTop: 0}}>
          <div className="container">
            <div className="row g-4">
              {products.map((product, index) => (
                <div key={product.id} className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay={index * 100}>
                  <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: '25px',
                    overflow: 'hidden',
                    border: `1px solid ${product.color}30`,
                    transition: 'all 0.4s',
                    cursor: 'pointer',
                    height: '100%'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = `0 20px 50px ${product.color}40`;
                    e.currentTarget.style.borderColor = product.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = `${product.color}30`;
                  }}>
                    {/* Product Image Placeholder */}
                    <div style={{
                      height: '250px',
                      background: `linear-gradient(135deg, ${product.color}30, ${product.color}10)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}>
                      {product.badge && (
                        <div style={{
                          position: 'absolute',
                          top: '15px',
                          right: '15px',
                          background: product.color,
                          color: '#000',
                          padding: '6px 15px',
                          borderRadius: '15px',
                          fontSize: '11px',
                          fontWeight: '700'
                        }}>
                          {product.badge}
                        </div>
                      )}
                      <i className="bi bi-image" style={{fontSize: '64px', color: `${product.color}80`}}></i>
                    </div>
                    
                    {/* Product Info */}
                    <div style={{padding: '2rem'}}>
                      <div style={{
                        display: 'inline-block',
                        background: `${product.color}20`,
                        color: product.color,
                        padding: '4px 12px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '700',
                        marginBottom: '1rem'
                      }}>
                        {product.category}
                      </div>
                      <h4 style={{color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '0.8rem'}}>{product.name}</h4>
                      <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '1.5rem'}}>{product.desc}</p>
                      
                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                        <div>
                          <span style={{fontSize: '28px', fontWeight: '900', color: product.color}}>RM {product.price}</span>
                          <span style={{fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginLeft: '5px'}}>/ unit</span>
                        </div>
                        <button 
                          onClick={() => setCart(cart + 1)}
                          style={{
                            padding: '10px 20px',
                            background: product.color,
                            color: '#000',
                            border: 'none',
                            borderRadius: '20px',
                            fontSize: '14px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}>
                          <i className="bi bi-cart-plus-fill"></i>
                          Add
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bulk Order CTA */}
        <section className="section dark-background" style={{background: 'linear-gradient(135deg, #1a1400 0%, #2d1a00 50%, #1a1400 100%)'}}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6" data-aos="fade-right">
                <h2 style={{fontSize: '42px', fontWeight: '900', color: '#fff', marginBottom: '1.5rem'}}>
                  Need <span style={{color: '#ffff00'}}>Bulk Orders</span>?
                </h2>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', lineHeight: '1.8'}}>
                  Get special pricing for large quantities. Perfect for corporate events, conferences, and team building activities.
                </p>
                <ul style={{listStyle: 'none', padding: 0, marginBottom: '2rem'}}>
                  {[
                    'Minimum order: 50 units',
                    'Custom branding & logo printing',
                    'Bulk discount up to 30%',
                    'Dedicated account manager',
                    'Fast turnaround time'
                  ].map((item, index) => (
                    <li key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '1rem',
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '15px'
                    }}>
                      <i className="bi bi-check-circle-fill" style={{color: '#ffff00', fontSize: '20px'}}></i>
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="/contact" style={{
                  display: 'inline-block',
                  padding: '15px 40px',
                  background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                  borderRadius: '30px',
                  color: '#000',
                  textDecoration: 'none',
                  fontWeight: '800',
                  fontSize: '16px',
                  boxShadow: '0 15px 40px rgba(255,255,0,0.4)'
                }}>
                  Request Bulk Quote
                </a>
              </div>
              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '1px solid rgba(255,255,0,0.2)'
                }}>
                  <h4 style={{color: '#ffff00', fontSize: '24px', fontWeight: '700', marginBottom: '2rem'}}>Popular Bulk Items</h4>
                  {[
                    {name: 'Event T-Shirts', qty: '100+ units', saving: '25% off'},
                    {name: 'Tote Bags', qty: '200+ units', saving: '30% off'},
                    {name: 'Corporate Gift Sets', qty: '50+ sets', saving: '20% off'}
                  ].map((item, index) => (
                    <div key={index} style={{
                      background: 'rgba(255,255,0,0.05)',
                      padding: '1.5rem',
                      borderRadius: '15px',
                      marginBottom: '1rem',
                      border: '1px solid rgba(255,255,0,0.1)'
                    }}>
                      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                        <div>
                          <h6 style={{color: '#fff', fontSize: '16px', fontWeight: '700', marginBottom: '0.3rem'}}>{item.name}</h6>
                          <p style={{color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '0'}}>{item.qty}</p>
                        </div>
                        <div style={{
                          background: '#ffff00',
                          color: '#000',
                          padding: '6px 15px',
                          borderRadius: '15px',
                          fontSize: '12px',
                          fontWeight: '700'
                        }}>
                          {item.saving}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="section dark-background">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center" data-aos="zoom-in">
                <h2 style={{fontSize: '42px', fontWeight: '900', color: '#fff', marginBottom: '1.5rem'}}>
                  Questions About Our Products?
                </h2>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem'}}>
                  Our team is here to help you find the perfect merchandise for your event or company.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <a href="tel:+60389590530" style={{
                    padding: '15px 35px',
                    background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                    borderRadius: '30px',
                    color: '#000',
                    textDecoration: 'none',
                    fontWeight: '800',
                    fontSize: '16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 15px 40px rgba(255,255,0,0.4)'
                  }}>
                    <i className="bi bi-telephone-fill"></i>
                    03-8959 0530
                  </a>
                  <a href="mailto:support@smartcreative.my" style={{
                    padding: '15px 35px',
                    background: 'transparent',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '30px',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <i className="bi bi-envelope-fill"></i>
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

