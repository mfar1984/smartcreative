"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../../home-dark.css";

export default function EventManagementPage() {
  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Split Design with Video BG Effect */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center'}}>
          <div className="container" style={{position: 'relative', zIndex: 2}}>
            <div className="row align-items-center">
              <div className="col-lg-6" data-aos="fade-right">
                <div className="service-badge mb-3">
                  <span style={{
                    background: 'linear-gradient(135deg, #00ffff, #0099ff)',
                    padding: '8px 20px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600',
                    color: '#000'
                  }}>
                    EVENT MANAGEMENT SERVICES
                  </span>
                </div>
                <h1 className="mb-4" style={{fontSize: '48px', fontWeight: '800', color: '#fff', lineHeight: '1.2'}}>
                  Creating <span style={{color: '#00ffff', textShadow: '0 0 30px rgba(0,255,255,0.8)'}}>Unforgettable</span> Events
                </h1>
                <p className="mb-4" style={{fontSize: '18px', color: 'rgba(255,255,255,0.9)', lineHeight: '1.8'}}>
                  From corporate conferences to community celebrations, we bring your vision to life with meticulous planning, creative execution, and seamless coordination.
                </p>
                <div className="d-flex gap-3">
                  <a href="#packages" className="btn-get-started">View Packages</a>
                  <a href="#contact" className="btn-watch-video d-flex align-items-center">
                    <i className="bi bi-telephone me-2"></i>
                    <span>Contact Us</span>
                  </a>
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div className="stats-grid">
                  <div className="stat-box" style={{background: 'linear-gradient(135deg, rgba(0,255,255,0.2), rgba(0,153,255,0.1))', padding: '2rem', borderRadius: '15px', border: '1px solid rgba(0,255,255,0.3)', marginBottom: '1rem'}}>
                    <h3 style={{fontSize: '42px', fontWeight: '800', color: '#00ffff', marginBottom: '0.5rem'}}>500+</h3>
                    <p style={{color: 'rgba(255,255,255,0.9)', marginBottom: '0'}}>Events Successfully Delivered</p>
                  </div>
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="stat-box" style={{background: 'rgba(255,0,255,0.15)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,0,255,0.3)', textAlign: 'center'}}>
                        <h4 style={{fontSize: '32px', fontWeight: '700', color: '#ff00ff'}}>98%</h4>
                        <p style={{fontSize: '14px', color: 'rgba(255,255,255,0.8)', marginBottom: '0'}}>Client Satisfaction</p>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="stat-box" style={{background: 'rgba(255,255,0,0.15)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,0,0.3)', textAlign: 'center'}}>
                        <h4 style={{fontSize: '32px', fontWeight: '700', color: '#ffff00'}}>50K+</h4>
                        <p style={{fontSize: '14px', color: 'rgba(255,255,255,0.8)', marginBottom: '0'}}>Attendees Managed</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview - Card Grid */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Our Event Management Services</h2>
            <p>Comprehensive solutions for every type of event</p>
          </div>

          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                <div className="service-card-neon neon-border-cyan">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-building" style={{fontSize: '56px'}}></i>
                  </div>
                  <h4 className="mb-3">Corporate Events</h4>
                  <ul className="stat-list mb-0">
                    <li>Annual General Meetings (AGM)</li>
                    <li>Product Launches</li>
                    <li>Corporate Dinners & Galas</li>
                    <li>Team Building Activities</li>
                    <li>Award Ceremonies</li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                <div className="service-card-neon neon-border-magenta">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-people-fill" style={{fontSize: '56px'}}></i>
                  </div>
                  <h4 className="mb-3">Conferences & Seminars</h4>
                  <ul className="stat-list mb-0">
                    <li>International Conferences</li>
                    <li>Industry Seminars & Workshops</li>
                    <li>Professional Development Events</li>
                    <li>Educational Symposiums</li>
                    <li>Networking Sessions</li>
                  </ul>
                </div>
              </div>

              <div className="col-lg-4 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                <div className="service-card-neon neon-border-yellow">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-heart-fill" style={{fontSize: '56px'}}></i>
                  </div>
                  <h4 className="mb-3">Community & Social Events</h4>
                  <ul className="stat-list mb-0">
                    <li>Charity Fundraisers</li>
                    <li>Cultural Festivals</li>
                    <li>Sports Tournaments</li>
                    <li>Community Celebrations</li>
                    <li>Public Gatherings</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Event Planning Process - Timeline Design */}
        <section className="section dark-background" style={{background: 'linear-gradient(180deg, #000000 0%, #0a0a0a 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Our Event Planning Process</h2>
            <p>From concept to completion - A proven 6-step methodology</p>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="timeline-wrapper">
                  {[
                    {
                      step: '01',
                      title: 'Discovery & Consultation',
                      desc: 'Understanding your vision, objectives, budget, and requirements through detailed discussions.',
                      color: '#00ffff',
                      delay: 100
                    },
                    {
                      step: '02',
                      title: 'Concept Development',
                      desc: 'Creating event themes, designing layouts, and developing comprehensive project timelines.',
                      color: '#ff00ff',
                      delay: 200
                    },
                    {
                      step: '03',
                      title: 'Vendor Coordination',
                      desc: 'Securing venues, catering, AV equipment, entertainment, and all necessary suppliers.',
                      color: '#ffff00',
                      delay: 300
                    },
                    {
                      step: '04',
                      title: 'Registration & Logistics',
                      desc: 'Managing attendee registration, travel arrangements, accommodations, and materials.',
                      color: '#00ff88',
                      delay: 400
                    },
                    {
                      step: '05',
                      title: 'Event Execution',
                      desc: 'On-site management, real-time coordination, troubleshooting, and ensuring smooth operations.',
                      color: '#ff9500',
                      delay: 500
                    },
                    {
                      step: '06',
                      title: 'Post-Event Analysis',
                      desc: 'Gathering feedback, analyzing metrics, and providing comprehensive reports for future improvements.',
                      color: '#4d9aff',
                      delay: 600
                    }
                  ].map((item, index) => (
                    <div key={index} className="row mb-5 align-items-center" data-aos="fade-up" data-aos-delay={item.delay}>
                      <div className="col-lg-2 text-center">
                        <div style={{
                          width: '100px',
                          height: '100px',
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${item.color}, transparent)`,
                          border: `3px solid ${item.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '0 auto',
                          boxShadow: `0 0 30px ${item.color}80`
                        }}>
                          <span style={{fontSize: '32px', fontWeight: '800', color: item.color}}>{item.step}</span>
                        </div>
                      </div>
                      <div className="col-lg-10">
                        <div style={{
                          background: 'rgba(255,255,255,0.05)',
                          padding: '2rem',
                          borderRadius: '15px',
                          borderLeft: `4px solid ${item.color}`
                        }}>
                          <h4 style={{color: item.color, marginBottom: '0.5rem', fontSize: '24px'}}>{item.title}</h4>
                          <p style={{color: 'rgba(255,255,255,0.9)', marginBottom: '0', fontSize: '16px'}}>{item.desc}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Packages Section - Pricing Cards */}
        <section id="packages" className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Event Management Packages</h2>
            <p>Flexible solutions tailored to your needs and budget</p>
          </div>

          <div className="container">
            <div className="row gy-4 justify-content-center">
              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="100">
                <div className="value-card-neon neon-border-blue text-center h-100">
                  <div className="value-card-glow"></div>
                  <div style={{padding: '1rem 0'}}>
                    <h6 style={{color: '#4d9aff', fontSize: '14px', fontWeight: '600', letterSpacing: '2px'}}>BASIC</h6>
                    <h3 style={{fontSize: '42px', fontWeight: '800', color: '#fff', margin: '1rem 0'}}>Starter</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '2rem'}}>Perfect for small gatherings</p>
                  </div>
                  <ul className="stat-list text-start mb-4">
                    <li>Up to 50 attendees</li>
                    <li>Venue recommendation</li>
                    <li>Basic event coordination</li>
                    <li>Registration management</li>
                    <li>Day-of coordination</li>
                    <li>Email support</li>
                  </ul>
                  <div style={{marginTop: 'auto'}}>
                    <a href="#contact" style={{
                      display: 'inline-block',
                      padding: '12px 30px',
                      background: 'rgba(77,154,255,0.2)',
                      border: '2px solid #4d9aff',
                      borderRadius: '25px',
                      color: '#4d9aff',
                      textDecoration: 'none',
                      fontWeight: '600',
                      transition: 'all 0.3s'
                    }}>Get Quote</a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="200">
                <div className="value-card-neon neon-border-cyan text-center h-100" style={{transform: 'scale(1.05)', zIndex: 2}}>
                  <div className="value-card-glow"></div>
                  <div style={{background: 'linear-gradient(135deg, #00ffff, #0099ff)', padding: '8px', borderRadius: '20px', display: 'inline-block', marginBottom: '1rem'}}>
                    <span style={{color: '#000', fontSize: '12px', fontWeight: '700', padding: '0 10px'}}>MOST POPULAR</span>
                  </div>
                  <div style={{padding: '1rem 0'}}>
                    <h6 style={{color: '#00ffff', fontSize: '14px', fontWeight: '600', letterSpacing: '2px'}}>PROFESSIONAL</h6>
                    <h3 style={{fontSize: '42px', fontWeight: '800', color: '#fff', margin: '1rem 0'}}>Business</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '2rem'}}>Ideal for corporate events</p>
                  </div>
                  <ul className="stat-list text-start mb-4">
                    <li>Up to 200 attendees</li>
                    <li>Venue booking & management</li>
                    <li>Full event planning</li>
                    <li>Vendor coordination</li>
                    <li>Registration platform</li>
                    <li>On-site management team</li>
                    <li>Post-event report</li>
                    <li>24/7 support</li>
                  </ul>
                  <div style={{marginTop: 'auto'}}>
                    <a href="#contact" style={{
                      display: 'inline-block',
                      padding: '12px 30px',
                      background: '#00ffff',
                      border: 'none',
                      borderRadius: '25px',
                      color: '#000',
                      textDecoration: 'none',
                      fontWeight: '700',
                      boxShadow: '0 0 30px rgba(0,255,255,0.6)',
                      transition: 'all 0.3s'
                    }}>Get Quote</a>
                  </div>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="300">
                <div className="value-card-neon neon-border-magenta text-center h-100">
                  <div className="value-card-glow"></div>
                  <div style={{padding: '1rem 0'}}>
                    <h6 style={{color: '#ff00ff', fontSize: '14px', fontWeight: '600', letterSpacing: '2px'}}>PREMIUM</h6>
                    <h3 style={{fontSize: '42px', fontWeight: '800', color: '#fff', margin: '1rem 0'}}>Enterprise</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '2rem'}}>For large-scale events</p>
                  </div>
                  <ul className="stat-list text-start mb-4">
                    <li>Unlimited attendees</li>
                    <li>Premium venue selection</li>
                    <li>End-to-end event management</li>
                    <li>Multiple vendor coordination</li>
                    <li>Custom registration system</li>
                    <li>Dedicated project manager</li>
                    <li>VIP guest management</li>
                    <li>Live streaming setup</li>
                    <li>Comprehensive analytics</li>
                    <li>White-glove service</li>
                  </ul>
                  <div style={{marginTop: 'auto'}}>
                    <a href="#contact" style={{
                      display: 'inline-block',
                      padding: '12px 30px',
                      background: 'rgba(255,0,255,0.2)',
                      border: '2px solid #ff00ff',
                      borderRadius: '25px',
                      color: '#ff00ff',
                      textDecoration: 'none',
                      fontWeight: '600',
                      transition: 'all 0.3s'
                    }}>Get Quote</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="contact" className="section dark-background" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)'}}>
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-8 text-center" data-aos="zoom-in">
                <h2 className="mb-4" style={{fontSize: '42px', color: '#fff'}}>Ready to Create Your Perfect Event?</h2>
                <p className="mb-4" style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)'}}>
                  Let's discuss your event vision and bring it to life. Contact us today for a free consultation.
                </p>
                <div className="d-flex gap-3 justify-content-center flex-wrap">
                  <a href="tel:+60389590530" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '15px 35px',
                    background: 'linear-gradient(135deg, #00ffff, #0099ff)',
                    borderRadius: '30px',
                    color: '#000',
                    textDecoration: 'none',
                    fontWeight: '700',
                    fontSize: '16px',
                    boxShadow: '0 10px 30px rgba(0,255,255,0.4)'
                  }}>
                    <i className="bi bi-telephone-fill"></i>
                    Call Us: 03-8959 0530
                  </a>
                  <a href="mailto:support@smartcreative.my" style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '15px 35px',
                    background: 'rgba(255,255,255,0.1)',
                    border: '2px solid rgba(255,255,255,0.3)',
                    borderRadius: '30px',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '16px'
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

