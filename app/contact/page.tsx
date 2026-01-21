"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../home-dark.css";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Form submitted! We will contact you soon.');
  };

  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Contact */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative'}}>
          <div className="container" style={{position: 'relative', zIndex: 2}}>
            <div className="row align-items-center">
              <div className="col-lg-6" data-aos="fade-right">
                <div style={{marginBottom: '2rem'}}>
                  <span style={{
                    background: 'rgba(0,255,255,0.2)',
                    border: '1px solid #00ffff',
                    padding: '10px 25px',
                    borderRadius: '25px',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#00ffff',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    display: 'inline-block'
                  }}>
                    Get In Touch
                  </span>
                </div>
                <h1 style={{
                  fontSize: '64px',
                  fontWeight: '900',
                  color: '#fff',
                  marginBottom: '1.5rem',
                  lineHeight: '1.1'
                }}>
                  Let's Start <br/>
                  <span style={{
                    background: 'linear-gradient(135deg, #00ffff, #0099ff, #ff00ff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}>Something Great</span>
                </h1>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '3rem', lineHeight: '1.8'}}>
                  Have a question or ready to start your project? We're here to help. Reach out to us and let's create something amazing together.
                </p>

                {/* Contact Info Cards */}
                <div className="row g-3">
                  {[
                    {
                      icon: 'bi-telephone-fill',
                      title: 'Call Us',
                      info: '03-8959 0530',
                      link: 'tel:+60389590530',
                      color: '#00ffff'
                    },
                    {
                      icon: 'bi-envelope-fill',
                      title: 'Email Us',
                      info: 'support@smartcreative.my',
                      link: 'mailto:support@smartcreative.my',
                      color: '#ff00ff'
                    },
                    {
                      icon: 'bi-whatsapp',
                      title: 'WhatsApp',
                      info: '+60 12-345 6789',
                      link: 'https://wa.me/60123456789',
                      color: '#00ff88'
                    }
                  ].map((contact, index) => (
                    <div key={index} className="col-12">
                      <a href={contact.link} style={{textDecoration: 'none'}} target={contact.icon === 'bi-whatsapp' ? '_blank' : undefined}>
                        <div style={{
                          background: `${contact.color}10`,
                          padding: '1.5rem',
                          borderRadius: '15px',
                          border: `1px solid ${contact.color}30`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '1.5rem',
                          transition: 'all 0.3s',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = `${contact.color}20`;
                          e.currentTarget.style.borderColor = contact.color;
                          e.currentTarget.style.transform = 'translateX(10px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = `${contact.color}10`;
                          e.currentTarget.style.borderColor = `${contact.color}30`;
                          e.currentTarget.style.transform = 'translateX(0)';
                        }}>
                          <div style={{
                            width: '60px',
                            height: '60px',
                            background: `${contact.color}30`,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0
                          }}>
                            <i className={`bi ${contact.icon}`} style={{fontSize: '24px', color: contact.color}}></i>
                          </div>
                          <div>
                            <h6 style={{color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginBottom: '0.3rem', fontWeight: '600'}}>{contact.title}</h6>
                            <p style={{color: '#fff', fontSize: '16px', fontWeight: '700', marginBottom: '0'}}>{contact.info}</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                {/* Contact Form */}
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '1px solid rgba(0,255,255,0.2)',
                  backdropFilter: 'blur(10px)'
                }}>
                  <h3 style={{color: '#00ffff', fontSize: '28px', fontWeight: '800', marginBottom: '2rem'}}>Send Us a Message</h3>
                  
                  <form onSubmit={handleSubmit}>
                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', display: 'block'}}>
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '15px',
                          outline: 'none',
                          transition: 'all 0.3s'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00ffff';
                          e.currentTarget.style.background = 'rgba(0,255,255,0.05)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                      />
                    </div>

                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', display: 'block'}}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '15px',
                          outline: 'none'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00ffff';
                          e.currentTarget.style.background = 'rgba(0,255,255,0.05)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                      />
                    </div>

                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', display: 'block'}}>
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '15px',
                          outline: 'none'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00ffff';
                          e.currentTarget.style.background = 'rgba(0,255,255,0.05)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                      />
                    </div>

                    <div style={{marginBottom: '1.5rem'}}>
                      <label style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', display: 'block'}}>
                        Service Interested *
                      </label>
                      <select
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: formData.service ? '#fff' : 'rgba(255,255,255,0.5)',
                          fontSize: '15px',
                          outline: 'none',
                          cursor: 'pointer'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00ffff';
                          e.currentTarget.style.background = 'rgba(0,255,255,0.05)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                      >
                        <option value="">Select a service</option>
                        <option value="event">Event Management</option>
                        <option value="registration">Online Registration</option>
                        <option value="creative">Digital Creative</option>
                        <option value="merchandise">Merchandise & Products</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div style={{marginBottom: '2rem'}}>
                      <label style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', fontWeight: '600', marginBottom: '0.5rem', display: 'block'}}>
                        Your Message *
                      </label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        rows={5}
                        style={{
                          width: '100%',
                          padding: '12px 20px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '12px',
                          color: '#fff',
                          fontSize: '15px',
                          outline: 'none',
                          resize: 'vertical'
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00ffff';
                          e.currentTarget.style.background = 'rgba(0,255,255,0.05)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                        }}
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      style={{
                        width: '100%',
                        padding: '15px',
                        background: 'linear-gradient(135deg, #00ffff, #0099ff)',
                        border: 'none',
                        borderRadius: '25px',
                        color: '#000',
                        fontSize: '16px',
                        fontWeight: '800',
                        cursor: 'pointer',
                        boxShadow: '0 15px 40px rgba(0,255,255,0.4)',
                        transition: 'all 0.3s',
                        textTransform: 'uppercase',
                        letterSpacing: '1px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,255,255,0.6)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,255,255,0.4)';
                      }}
                    >
                      Send Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Location */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Visit Our Office</h2>
            <p>Located in the heart of Kuala Lumpur</p>
          </div>

          <div className="container">
            <div className="row g-4">
              <div className="col-lg-6" data-aos="fade-right">
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  height: '100%'
                }}>
                  <h3 style={{color: '#00ffff', fontSize: '28px', fontWeight: '800', marginBottom: '2rem'}}>Office Address</h3>
                  
                  <div style={{marginBottom: '2rem'}}>
                    <h6 style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '600', marginBottom: '1rem'}}>Main Office</h6>
                    <p style={{color: '#fff', fontSize: '16px', lineHeight: '1.8', marginBottom: '0'}}>
                      <strong>Smart Digital Creative Management & Resources</strong><br/>
                      (202303326459 / 003562257-U)<br/>
                      Suite: 33-01, 33rd Floor<br/>
                      Menara Keck Seng<br/>
                      203 Jalan Bukit Bintang<br/>
                      55100 Kuala Lumpur, Malaysia
                    </p>
                  </div>

                  <div style={{marginBottom: '2rem'}}>
                    <h6 style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px', fontWeight: '600', marginBottom: '1rem'}}>Business Hours</h6>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem'}}>
                      {[
                        {day: 'Monday - Friday', time: '9:00 AM - 6:00 PM'},
                        {day: 'Saturday', time: '10:00 AM - 2:00 PM'},
                        {day: 'Sunday', time: 'Closed'},
                        {day: 'Public Holidays', time: 'Closed'}
                      ].map((schedule, index) => (
                        <div key={index}>
                          <p style={{color: 'rgba(255,255,255,0.6)', fontSize: '13px', marginBottom: '0.2rem'}}>{schedule.day}</p>
                          <p style={{color: '#fff', fontSize: '14px', fontWeight: '600', marginBottom: '0'}}>{schedule.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <a 
                      href="https://maps.google.com/?q=Menara+Keck+Seng+Kuala+Lumpur" 
                      target="_blank"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '12px 30px',
                        background: 'rgba(0,255,255,0.1)',
                        border: '2px solid #00ffff',
                        borderRadius: '25px',
                        color: '#00ffff',
                        textDecoration: 'none',
                        fontWeight: '700',
                        fontSize: '14px'
                      }}
                    >
                      <i className="bi bi-map"></i>
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                {/* Map Placeholder */}
                <div style={{
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.1), rgba(0,153,255,0.05))',
                  borderRadius: '25px',
                  border: '2px solid rgba(0,255,255,0.2)',
                  height: '100%',
                  minHeight: '500px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{textAlign: 'center'}}>
                    <i className="bi bi-geo-alt-fill" style={{fontSize: '64px', color: '#00ffff', marginBottom: '1rem', display: 'block'}}></i>
                    <h4 style={{color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '0.5rem'}}>Menara Keck Seng</h4>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '15px'}}>Jalan Bukit Bintang, KL</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section dark-background" style={{background: 'linear-gradient(180deg, #000 0%, #001a33 50%, #000 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions</p>
          </div>

          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {[
                  {
                    q: 'What services do you provide?',
                    a: 'We specialize in event management, online registration platforms, digital creative solutions, and promotional merchandise. Each service can be customized to meet your specific needs.'
                  },
                  {
                    q: 'How far in advance should I book your services?',
                    a: 'For events, we recommend booking at least 3-6 months in advance for large-scale events, and 1-2 months for smaller events. Digital creative and registration services can typically be started within 1-2 weeks.'
                  },
                  {
                    q: 'Do you offer packages or custom pricing?',
                    a: 'Yes, we offer both pre-designed packages and fully customized solutions. Contact us for a detailed quote based on your specific requirements and budget.'
                  },
                  {
                    q: 'What is your coverage area?',
                    a: 'We primarily serve clients across Malaysia, with our main office in Kuala Lumpur. For large-scale events, we can coordinate services nationwide.'
                  },
                  {
                    q: 'Can you handle last-minute requests?',
                    a: 'While we prefer advance bookings for optimal planning, we do accommodate urgent requests when possible. Contact us immediately and we\'ll do our best to assist you.'
                  }
                ].map((faq, index) => (
                  <div key={index} data-aos="fade-up" data-aos-delay={index * 100} style={{marginBottom: '1.5rem'}}>
                    <div style={{
                      background: 'rgba(255,255,255,0.03)',
                      padding: '2rem',
                      borderRadius: '20px',
                      border: '1px solid rgba(0,255,255,0.2)'
                    }}>
                      <h5 style={{color: '#00ffff', fontSize: '18px', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'flex-start', gap: '10px'}}>
                        <i className="bi bi-question-circle-fill" style={{fontSize: '20px', marginTop: '2px'}}></i>
                        {faq.q}
                      </h5>
                      <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '15px', lineHeight: '1.7', marginBottom: '0', paddingLeft: '30px'}}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

