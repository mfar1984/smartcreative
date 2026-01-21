"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../home-dark.css";

export default function PortfolioPage() {
  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Portfolio Showcase */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative'}}>
          <div className="container text-center" style={{position: 'relative', zIndex: 2}}>
            <div className="row justify-content-center">
              <div className="col-lg-10" data-aos="fade-up">
                <div style={{marginBottom: '2rem'}}>
                  <span style={{
                    background: 'linear-gradient(135deg, rgba(0,255,255,0.2), rgba(255,0,255,0.2))',
                    border: '1px solid rgba(0,255,255,0.5)',
                    padding: '10px 30px',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#00ffff',
                    textTransform: 'uppercase',
                    letterSpacing: '3px',
                    display: 'inline-block'
                  }}>
                    Our Portfolio
                  </span>
                </div>
                <h1 style={{
                  fontSize: '72px',
                  fontWeight: '900',
                  color: '#fff',
                  marginBottom: '1.5rem',
                  lineHeight: '1.1'
                }}>
                  Showcasing Our <br/>
                  <span style={{
                    background: 'linear-gradient(135deg, #00ffff, #ff00ff, #ffff00)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>Best Work</span>
                </h1>
                <p style={{fontSize: '20px', color: 'rgba(255,255,255,0.8)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: '1.8'}}>
                  Explore our diverse portfolio of successful events, creative projects, and digital solutions delivered for clients across Malaysia.
                </p>

                {/* Category Filters */}
                <div className="d-flex gap-3 justify-content-center flex-wrap mb-5">
                  {['All Projects', 'Event Management', 'Digital Creative', 'Registration Systems'].map((cat, index) => (
                    <button key={index} style={{
                      padding: '12px 28px',
                      background: index === 0 ? 'linear-gradient(135deg, #00ffff, #0099ff)' : 'rgba(255,255,255,0.05)',
                      border: index === 0 ? 'none' : '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '25px',
                      color: index === 0 ? '#000' : '#fff',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s'
                    }}>
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Stats */}
                <div className="row g-4 justify-content-center">
                  {[
                    {num: '500+', label: 'Projects Delivered'},
                    {num: '200+', label: 'Happy Clients'},
                    {num: '50K+', label: 'Attendees Managed'}
                  ].map((stat, index) => (
                    <div key={index} className="col-lg-3 col-md-4">
                      <div style={{
                        background: 'rgba(255,255,255,0.03)',
                        padding: '2rem 1rem',
                        borderRadius: '15px',
                        border: '1px solid rgba(255,255,255,0.1)'
                      }}>
                        <h3 style={{fontSize: '36px', fontWeight: '900', color: '#00ffff', marginBottom: '0.5rem'}}>{stat.num}</h3>
                        <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '0'}}>{stat.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects - Grid Layout */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Featured Projects</h2>
            <p>Our most impactful and successful deliveries</p>
          </div>

          <div className="container">
            <div className="row g-4">
              {/* Large Feature Project */}
              <div className="col-lg-8" data-aos="zoom-in" data-aos-delay="100">
                <div style={{
                  position: 'relative',
                  borderRadius: '25px',
                  overflow: 'hidden',
                  height: '500px',
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.2), rgba(0,153,255,0.1))',
                  border: '2px solid rgba(0,255,255,0.3)',
                  cursor: 'pointer',
                  transition: 'all 0.4s'
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)',
                    padding: '3rem 2.5rem',
                    zIndex: 2
                  }}>
                    <div style={{display: 'inline-block', background: '#00ffff', color: '#000', padding: '5px 15px', borderRadius: '15px', fontSize: '12px', fontWeight: '700', marginBottom: '1rem'}}>
                      EVENT MANAGEMENT
                    </div>
                    <h3 style={{color: '#fff', fontSize: '32px', fontWeight: '800', marginBottom: '1rem'}}>National Tech Conference 2024</h3>
                    <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '16px', marginBottom: '1.5rem'}}>
                      Managed a 3-day international technology conference with 2,000+ attendees, featuring 50+ speakers across multiple stages with seamless coordination.
                    </p>
                    <div className="d-flex gap-3 flex-wrap">
                      <span style={{background: 'rgba(255,255,255,0.1)', padding: '8px 15px', borderRadius: '20px', fontSize: '13px', color: '#fff'}}>2,000 Attendees</span>
                      <span style={{background: 'rgba(255,255,255,0.1)', padding: '8px 15px', borderRadius: '20px', fontSize: '13px', color: '#fff'}}>3 Days</span>
                      <span style={{background: 'rgba(255,255,255,0.1)', padding: '8px 15px', borderRadius: '20px', fontSize: '13px', color: '#fff'}}>50+ Speakers</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Medium Project */}
              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="150">
                <div style={{
                  position: 'relative',
                  borderRadius: '25px',
                  overflow: 'hidden',
                  height: '500px',
                  background: 'linear-gradient(135deg, rgba(255,0,255,0.2), rgba(255,0,153,0.1))',
                  border: '2px solid rgba(255,0,255,0.3)',
                  cursor: 'pointer'
                }}>
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(0,0,0,0.95), transparent)',
                    padding: '2.5rem 2rem'
                  }}>
                    <div style={{display: 'inline-block', background: '#ff00ff', color: '#fff', padding: '5px 15px', borderRadius: '15px', fontSize: '12px', fontWeight: '700', marginBottom: '1rem'}}>
                      DIGITAL CREATIVE
                    </div>
                    <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '1rem'}}>Corporate Rebranding</h4>
                    <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '1rem'}}>
                      Complete brand refresh including logo, identity, and marketing materials.
                    </p>
                    <div className="d-flex gap-2 flex-wrap">
                      <span style={{background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '15px', fontSize: '12px', color: '#fff'}}>Branding</span>
                      <span style={{background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '15px', fontSize: '12px', color: '#fff'}}>Design</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Small Projects */}
              {[
                {title: 'Marathon Registration System', cat: 'REGISTRATION', desc: '5,000+ runners registered online with QR ticketing', color: '#ffff00', tags: ['Online Platform', 'QR Codes']},
                {title: 'Product Launch Event', cat: 'EVENT', desc: 'High-profile product launch with 500 VIP guests', color: '#00ff88', tags: ['Corporate', 'VIP Management']},
                {title: 'Social Media Campaign', cat: 'CREATIVE', desc: '3-month campaign generating 2M+ impressions', color: '#ff9500', tags: ['Social Media', 'Content']}
              ].map((project, index) => (
                <div key={index} className="col-lg-4" data-aos="zoom-in" data-aos-delay={200 + (index * 50)}>
                  <div style={{
                    position: 'relative',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    height: '350px',
                    background: `linear-gradient(135deg, ${project.color}30, ${project.color}10)`,
                    border: `2px solid ${project.color}50`,
                    cursor: 'pointer',
                    transition: 'all 0.4s'
                  }}>
                    <div style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
                      padding: '2rem 1.5rem'
                    }}>
                      <div style={{display: 'inline-block', background: project.color, color: '#000', padding: '5px 12px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', marginBottom: '0.8rem'}}>
                        {project.cat}
                      </div>
                      <h5 style={{color: '#fff', fontSize: '18px', fontWeight: '700', marginBottom: '0.8rem'}}>{project.title}</h5>
                      <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '13px', marginBottom: '1rem'}}>{project.desc}</p>
                      <div className="d-flex gap-2 flex-wrap">
                        {project.tags.map((tag, i) => (
                          <span key={i} style={{background: 'rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', color: '#fff'}}>{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Client Testimonials - Carousel Style */}
        <section className="section dark-background" style={{background: 'linear-gradient(180deg, #000 0%, #1a001a 50%, #000 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2>Client Testimonials</h2>
            <p>What our clients say about working with us</p>
          </div>

          <div className="container">
            <div className="row g-4">
              {[
                {
                  name: 'Ahmad Razali',
                  position: 'CEO, Tech Innovations Sdn Bhd',
                  quote: 'Smart Digital Creative transformed our annual conference into an unforgettable experience. Their attention to detail and professionalism exceeded our expectations.',
                  rating: 5,
                  color: '#00ffff'
                },
                {
                  name: 'Sarah Lim',
                  position: 'Marketing Director, GreenEarth Foundation',
                  quote: 'The registration platform they built for our charity run was flawless. 5,000+ registrations processed smoothly with zero issues. Highly recommended!',
                  rating: 5,
                  color: '#ff00ff'
                },
                {
                  name: 'Dr. Farah Aziz',
                  position: 'Event Organizer, Medical Summit',
                  quote: 'From planning to execution, the team handled everything perfectly. Our international medical conference was a huge success thanks to their expertise.',
                  rating: 5,
                  color: '#ffff00'
                }
              ].map((testimonial, index) => (
                <div key={index} className="col-lg-4" data-aos="fade-up" data-aos-delay={index * 100}>
                  <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    padding: '2.5rem',
                    borderRadius: '20px',
                    border: `1px solid ${testimonial.color}30`,
                    height: '100%',
                    position: 'relative'
                  }}>
                    <div style={{marginBottom: '1.5rem'}}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <i key={i} className="bi bi-star-fill" style={{color: testimonial.color, fontSize: '18px', marginRight: '4px'}}></i>
                      ))}
                    </div>
                    <p style={{
                      color: 'rgba(255,255,255,0.9)',
                      fontSize: '15px',
                      lineHeight: '1.8',
                      marginBottom: '2rem',
                      fontStyle: 'italic'
                    }}>
                      "{testimonial.quote}"
                    </p>
                    <div style={{borderTop: `2px solid ${testimonial.color}30`, paddingTop: '1.5rem'}}>
                      <h5 style={{color: testimonial.color, fontSize: '18px', fontWeight: '700', marginBottom: '0.3rem'}}>{testimonial.name}</h5>
                      <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginBottom: '0'}}>{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Served */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Industries We Serve</h2>
            <p>Experience across diverse sectors and markets</p>
          </div>

          <div className="container">
            <div className="row g-3">
              {[
                {icon: 'bi-building', name: 'Corporate', color: '#00ffff'},
                {icon: 'bi-heart-pulse', name: 'Healthcare', color: '#ff00ff'},
                {icon: 'bi-mortarboard', name: 'Education', color: '#ffff00'},
                {icon: 'bi-gear', name: 'Technology', color: '#00ff88'},
                {icon: 'bi-bank', name: 'Finance', color: '#ff9500'},
                {icon: 'bi-shop', name: 'Retail', color: '#4d9aff'},
                {icon: 'bi-people', name: 'Non-Profit', color: '#ff3366'},
                {icon: 'bi-globe', name: 'Government', color: '#00ffaa'}
              ].map((industry, index) => (
                <div key={index} className="col-lg-3 col-md-4 col-6" data-aos="zoom-in" data-aos-delay={index * 50}>
                  <div style={{
                    background: `${industry.color}10`,
                    padding: '2rem 1rem',
                    borderRadius: '15px',
                    border: `1px solid ${industry.color}30`,
                    textAlign: 'center',
                    transition: 'all 0.3s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${industry.color}20`;
                    e.currentTarget.style.borderColor = industry.color;
                    e.currentTarget.style.transform = 'translateY(-5px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = `${industry.color}10`;
                    e.currentTarget.style.borderColor = `${industry.color}30`;
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}>
                    <i className={`bi ${industry.icon}`} style={{fontSize: '36px', color: industry.color, marginBottom: '1rem', display: 'block'}}></i>
                    <h6 style={{color: '#fff', fontSize: '14px', fontWeight: '600', marginBottom: '0'}}>{industry.name}</h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section dark-background" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #001a33 100%)'}}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center" data-aos="zoom-in">
                <h2 style={{fontSize: '48px', fontWeight: '900', color: '#fff', marginBottom: '1.5rem'}}>
                  Ready to Start Your Next Project?
                </h2>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem'}}>
                  Let's create something amazing together. Contact us to discuss your event, creative, or digital needs.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <a href="/contact" style={{
                    padding: '18px 45px',
                    background: 'linear-gradient(135deg, #00ffff, #0099ff)',
                    borderRadius: '30px',
                    color: '#000',
                    textDecoration: 'none',
                    fontWeight: '800',
                    fontSize: '16px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 15px 40px rgba(0,255,255,0.4)'
                  }}>
                    <i className="bi bi-chat-dots-fill"></i>
                    Start a Project
                  </a>
                  <a href="tel:+60389590530" style={{
                    padding: '18px 45px',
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
                    <i className="bi bi-telephone-fill"></i>
                    Call Us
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

