"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../../home-dark.css";

export default function OnlineRegistrationPage() {
  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Full Width with Overlay Pattern */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden'}}>
          {/* Animated Grid Background */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            opacity: 0.3,
            animation: 'gridMove 20s linear infinite'
          }}></div>
          
          <div className="container text-center" style={{position: 'relative', zIndex: 2}}>
            <div className="row justify-content-center">
              <div className="col-lg-10" data-aos="fade-up">
                <div className="mb-4">
                  <span style={{
                    background: 'rgba(255,0,255,0.2)',
                    border: '1px solid #ff00ff',
                    padding: '10px 25px',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#ff00ff',
                    textTransform: 'uppercase',
                    letterSpacing: '2px'
                  }}>
                    Online Registration Platform
                  </span>
                </div>
                <h1 className="mb-4" style={{
                  fontSize: '64px',
                  fontWeight: '900',
                  background: 'linear-gradient(135deg, #fff, #00ffff, #ff00ff)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: '1.2'
                }}>
                  Streamline Your Event Registration
                </h1>
                <p className="mb-5" style={{fontSize: '20px', color: 'rgba(255,255,255,0.9)', maxWidth: '800px', margin: '0 auto 2rem'}}>
                  Professional website rental services for event registration, program enrollment, and membership management platforms. Powerful, customizable, and easy to use.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <a href="#features" style={{
                    padding: '15px 40px',
                    background: 'linear-gradient(135deg, #ff00ff, #ff0099)',
                    borderRadius: '30px',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: '700',
                    fontSize: '16px',
                    boxShadow: '0 10px 40px rgba(255,0,255,0.5)'
                  }}>
                    Explore Features
                  </a>
                  <a href="#demo" style={{
                    padding: '15px 40px',
                    background: 'transparent',
                    border: '2px solid #00ffff',
                    borderRadius: '30px',
                    color: '#00ffff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '16px'
                  }}>
                    <i className="bi bi-play-circle me-2"></i>
                    View Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '10%',
            width: '150px',
            height: '150px',
            background: 'radial-gradient(circle, rgba(0,255,255,0.3), transparent)',
            borderRadius: '50%',
            filter: 'blur(40px)',
            animation: 'float 6s ease-in-out infinite'
          }}></div>
          <div style={{
            position: 'absolute',
            bottom: '20%',
            right: '10%',
            width: '200px',
            height: '200px',
            background: 'radial-gradient(circle, rgba(255,0,255,0.3), transparent)',
            borderRadius: '50%',
            filter: 'blur(60px)',
            animation: 'float 8s ease-in-out infinite reverse'
          }}></div>
        </section>

        {/* Platform Features - Icon Grid */}
        <section id="features" className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Platform Features</h2>
            <p>Everything you need to manage registrations seamlessly</p>
          </div>

          <div className="container">
            <div className="row g-4">
              {[
                {icon: 'bi-laptop', title: 'Custom Registration Forms', desc: 'Build forms with drag-and-drop builder. Add custom fields, conditional logic, and multi-step forms.', color: '#00ffff'},
                {icon: 'bi-credit-card', title: 'Secure Payment Gateway', desc: 'Accept payments via credit cards, FPX, e-wallets. PCI-DSS compliant with instant confirmation.', color: '#ff00ff'},
                {icon: 'bi-people', title: 'Attendee Management', desc: 'Track registrations, send automated emails, manage check-ins, and export attendee data easily.', color: '#ffff00'},
                {icon: 'bi-qr-code-scan', title: 'QR Code Integration', desc: 'Generate unique QR codes for each registrant. Fast check-in with mobile scanning capability.', color: '#00ff88'},
                {icon: 'bi-graph-up', title: 'Real-Time Analytics', desc: 'Monitor registration trends, revenue tracking, conversion rates, and demographic insights.', color: '#ff9500'},
                {icon: 'bi-phone', title: 'Mobile Responsive', desc: 'Fully optimized for all devices. Perfect experience on desktop, tablet, and mobile phones.', color: '#4d9aff'}
              ].map((feature, index) => (
                <div key={index} className="col-lg-4 col-md-6" data-aos="flip-up" data-aos-delay={index * 100}>
                  <div style={{
                    background: 'rgba(255,255,255,0.03)',
                    padding: '2.5rem',
                    borderRadius: '20px',
                    border: `1px solid ${feature.color}30`,
                    transition: 'all 0.4s',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px)';
                    e.currentTarget.style.boxShadow = `0 20px 50px ${feature.color}40`;
                    e.currentTarget.style.borderColor = feature.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.borderColor = `${feature.color}30`;
                  }}>
                    <div style={{
                      width: '80px',
                      height: '80px',
                      background: `linear-gradient(135deg, ${feature.color}30, transparent)`,
                      borderRadius: '20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.5rem',
                      border: `2px solid ${feature.color}50`
                    }}>
                      <i className={`bi ${feature.icon}`} style={{fontSize: '40px', color: feature.color}}></i>
                    </div>
                    <h4 style={{color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '1rem'}}>{feature.title}</h4>
                    <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '15px', lineHeight: '1.7', marginBottom: '0'}}>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use Cases - Tabbed Design */}
        <section className="section dark-background" style={{background: 'linear-gradient(180deg, #000 0%, #1a0033 50%, #000 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2>Perfect For Every Scenario</h2>
            <p>Versatile platform serving various registration needs</p>
          </div>

          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
                <div className="stat-card neon-border-magenta h-100">
                  <div className="stat-card-glow"></div>
                  <div style={{position: 'relative', zIndex: 2}}>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '1.5rem'}}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #ff00ff, #ff0099)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        <i className="bi bi-calendar-event" style={{fontSize: '32px', color: '#fff'}}></i>
                      </div>
                      <h3 style={{color: '#fff', fontSize: '24px', marginBottom: '0'}}>Event Registration</h3>
                    </div>
                    <ul className="stat-list">
                      <li>Conferences & Seminars</li>
                      <li>Workshops & Training Programs</li>
                      <li>Corporate Events & AGMs</li>
                      <li>Exhibitions & Trade Shows</li>
                      <li>Charity Runs & Tournaments</li>
                      <li>Webinars & Virtual Events</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div className="stat-card neon-border-cyan h-100">
                  <div className="stat-card-glow"></div>
                  <div style={{position: 'relative', zIndex: 2}}>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '1.5rem'}}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #00ffff, #0099ff)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        <i className="bi bi-person-badge" style={{fontSize: '32px', color: '#000'}}></i>
                      </div>
                      <h3 style={{color: '#fff', fontSize: '24px', marginBottom: '0'}}>Membership Management</h3>
                    </div>
                    <ul className="stat-list">
                      <li>Association Memberships</li>
                      <li>Club & Society Registrations</li>
                      <li>Subscription Management</li>
                      <li>Loyalty Programs</li>
                      <li>Professional Certifications</li>
                      <li>Community Platforms</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-right" data-aos-delay="300">
                <div className="stat-card neon-border-yellow h-100">
                  <div className="stat-card-glow"></div>
                  <div style={{position: 'relative', zIndex: 2}}>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '1.5rem'}}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #ffff00, #ffaa00)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        <i className="bi bi-mortarboard" style={{fontSize: '32px', color: '#000'}}></i>
                      </div>
                      <h3 style={{color: '#fff', fontSize: '24px', marginBottom: '0'}}>Educational Programs</h3>
                    </div>
                    <ul className="stat-list">
                      <li>Course Enrollments</li>
                      <li>School Admissions</li>
                      <li>Training Program Sign-ups</li>
                      <li>Student Registration Portals</li>
                      <li>Exam Registrations</li>
                      <li>Scholarship Applications</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="400">
                <div className="stat-card neon-border-teal h-100">
                  <div className="stat-card-glow"></div>
                  <div style={{position: 'relative', zIndex: 2}}>
                    <div style={{display: 'flex', alignItems: 'center', marginBottom: '1.5rem'}}>
                      <div style={{
                        width: '60px',
                        height: '60px',
                        background: 'linear-gradient(135deg, #00ffaa, #00cc88)',
                        borderRadius: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: '1rem'
                      }}>
                        <i className="bi bi-ticket-perforated" style={{fontSize: '32px', color: '#000'}}></i>
                      </div>
                      <h3 style={{color: '#fff', fontSize: '24px', marginBottom: '0'}}>Ticketing Systems</h3>
                    </div>
                    <ul className="stat-list">
                      <li>Concert & Show Tickets</li>
                      <li>Festival Passes</li>
                      <li>VIP & Early Bird Pricing</li>
                      <li>Group Bookings</li>
                      <li>Seat Selection</li>
                      <li>E-Ticket Distribution</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Capabilities - Comparison Table */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Technical Capabilities</h2>
            <p>Enterprise-grade features for professional event management</p>
          </div>

          <div className="container">
            <div className="row g-4">
              <div className="col-lg-12" data-aos="fade-up">
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <div className="table-responsive">
                    <table className="table table-dark mb-0" style={{fontSize: '14px'}}>
                      <thead style={{background: 'rgba(0,255,255,0.1)', borderBottom: '2px solid #00ffff'}}>
                        <tr>
                          <th style={{padding: '1.5rem', fontSize: '16px', fontWeight: '700', color: '#00ffff'}}>Feature</th>
                          <th style={{padding: '1.5rem', fontSize: '16px', fontWeight: '700', color: '#00ffff'}}>Capability</th>
                          <th style={{padding: '1.5rem', fontSize: '16px', fontWeight: '700', color: '#00ffff'}}>Benefit</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {feature: 'Unlimited Registrations', capability: 'No cap on attendees', benefit: 'Scale your events without limitations'},
                          {feature: 'Custom Branding', capability: 'White-label solution', benefit: 'Match your brand identity perfectly'},
                          {feature: 'Multi-Language Support', capability: 'Bahasa Malaysia & English', benefit: 'Reach wider audience base'},
                          {feature: 'Email Automation', capability: 'Confirmation, reminders, updates', benefit: 'Save time with automated communication'},
                          {feature: 'API Integration', capability: 'REST API & Webhooks', benefit: 'Connect with existing systems'},
                          {feature: 'Data Export', capability: 'CSV, Excel, PDF formats', benefit: 'Easy data analysis and reporting'},
                          {feature: 'SSL Security', capability: '256-bit encryption', benefit: 'Protect sensitive attendee data'},
                          {feature: 'Uptime SLA', capability: '99.9% guaranteed', benefit: 'Reliable platform for critical events'}
                        ].map((row, index) => (
                          <tr key={index} style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                            <td style={{padding: '1.2rem', color: '#fff', fontWeight: '600'}}>{row.feature}</td>
                            <td style={{padding: '1.2rem', color: 'rgba(255,255,255,0.8)'}}>{row.capability}</td>
                            <td style={{padding: '1.2rem', color: 'rgba(255,255,255,0.7)'}}>{row.benefit}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Plans - Horizontal Cards */}
        <section className="section dark-background" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #2d0a3d 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2>Flexible Pricing Plans</h2>
            <p>Choose the plan that fits your registration needs</p>
          </div>

          <div className="container">
            <div className="row g-4">
              {[
                {
                  name: 'Monthly Rental',
                  price: 'RM 500',
                  period: 'per month',
                  features: ['Up to 500 registrations/month', 'Custom registration form', 'Payment gateway integration', 'Email notifications', 'Basic analytics', 'Email support'],
                  color: '#00ffff',
                  delay: 100
                },
                {
                  name: 'Yearly Rental',
                  price: 'RM 5,000',
                  period: 'per year',
                  badge: '2 Months Free',
                  features: ['Unlimited registrations', 'Advanced form builder', 'Multi-event management', 'Custom branding', 'API access', 'Priority support', 'Dedicated account manager'],
                  color: '#ff00ff',
                  delay: 200
                },
                {
                  name: 'Custom Enterprise',
                  price: 'Contact Us',
                  period: 'tailored solution',
                  features: ['Fully customized platform', 'Dedicated infrastructure', 'Advanced integrations', 'Custom development', 'White-label solution', '24/7 support', 'SLA guarantee'],
                  color: '#ffff00',
                  delay: 300
                }
              ].map((plan, index) => (
                <div key={index} className="col-lg-12" data-aos="fade-up" data-aos-delay={plan.delay}>
                  <div style={{
                    background: `linear-gradient(90deg, ${plan.color}10, transparent)`,
                    border: `1px solid ${plan.color}50`,
                    borderRadius: '20px',
                    padding: '2.5rem',
                    transition: 'all 0.4s',
                    position: 'relative',
                    overflow: 'hidden'
                  }}>
                    <div className="row align-items-center">
                      <div className="col-lg-4">
                        {plan.badge && (
                          <div style={{
                            background: plan.color,
                            color: '#000',
                            padding: '5px 15px',
                            borderRadius: '15px',
                            fontSize: '12px',
                            fontWeight: '700',
                            display: 'inline-block',
                            marginBottom: '1rem'
                          }}>
                            {plan.badge}
                          </div>
                        )}
                        <h3 style={{color: plan.color, fontSize: '28px', fontWeight: '800', marginBottom: '0.5rem'}}>{plan.name}</h3>
                        <div style={{marginBottom: '1rem'}}>
                          <span style={{fontSize: '42px', fontWeight: '900', color: '#fff'}}>{plan.price}</span>
                          <span style={{fontSize: '16px', color: 'rgba(255,255,255,0.7)', marginLeft: '0.5rem'}}>/ {plan.period}</span>
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <ul className="row g-2" style={{listStyle: 'none', padding: 0, margin: 0}}>
                          {plan.features.map((feature, fIndex) => (
                            <li key={fIndex} className="col-md-6" style={{
                              display: 'flex',
                              alignItems: 'center',
                              color: 'rgba(255,255,255,0.9)',
                              fontSize: '14px',
                              padding: '0.3rem 0'
                            }}>
                              <i className="bi bi-check-circle-fill me-2" style={{color: plan.color, fontSize: '16px'}}></i>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-lg-2 text-end">
                        <a href="#contact" style={{
                          display: 'inline-block',
                          padding: '12px 30px',
                          background: plan.color,
                          color: '#000',
                          borderRadius: '25px',
                          textDecoration: 'none',
                          fontWeight: '700',
                          fontSize: '14px',
                          boxShadow: `0 10px 30px ${plan.color}50`
                        }}>
                          Get Started
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="section dark-background">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10 text-center" data-aos="zoom-in">
                <h2 className="mb-4" style={{fontSize: '48px', color: '#fff', fontWeight: '800'}}>
                  Start Managing Registrations Today
                </h2>
                <p className="mb-5" style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)', maxWidth: '700px', margin: '0 auto 2rem'}}>
                  Get your registration platform up and running in 24 hours. No setup fees, no hidden costs.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <a href="tel:+60389590530" style={{
                    padding: '18px 45px',
                    background: 'linear-gradient(135deg, #ff00ff, #ff0099)',
                    borderRadius: '30px',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: '700',
                    fontSize: '18px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    boxShadow: '0 15px 40px rgba(255,0,255,0.5)'
                  }}>
                    <i className="bi bi-telephone-fill"></i>
                    03-8959 0530
                  </a>
                  <a href="mailto:support@smartcreative.my" style={{
                    padding: '18px 45px',
                    background: 'transparent',
                    border: '2px solid #00ffff',
                    borderRadius: '30px',
                    color: '#00ffff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '18px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <i className="bi bi-envelope-fill"></i>
                    Request Demo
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

