"use client";

import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "../../home-dark.css";

export default function DigitalCreativePage() {
  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section - Asymmetric Layout */}
        <section className="hero section dark-background" style={{minHeight: '100vh', display: 'flex', alignItems: 'center', position: 'relative'}}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-7" data-aos="fade-up">
                <div style={{
                  background: 'linear-gradient(135deg, rgba(255,255,0,0.1), rgba(255,153,0,0.05))',
                  padding: '3rem',
                  borderRadius: '30px',
                  border: '1px solid rgba(255,255,0,0.2)',
                  position: 'relative'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-20px',
                    right: '30px',
                    background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                    padding: '10px 25px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '700',
                    color: '#000',
                    boxShadow: '0 10px 30px rgba(255,255,0,0.4)'
                  }}>
                    CREATIVE STUDIO
                  </div>
                  
                  <h1 style={{
                    fontSize: '56px',
                    fontWeight: '900',
                    color: '#fff',
                    marginBottom: '1.5rem',
                    lineHeight: '1.1'
                  }}>
                    Transform Your <br/>
                    <span style={{
                      background: 'linear-gradient(135deg, #ffff00, #ff9500, #ff0099)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>Brand Identity</span>
                  </h1>
                  
                  <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.9)', marginBottom: '2rem', lineHeight: '1.8'}}>
                    Professional digital creative solutions including graphic design, branding, social media management, content creation, and digital marketing strategies that make your brand stand out.
                  </p>

                  <div className="row g-3 mb-4">
                    {[
                      {label: 'Brand Design', icon: 'bi-palette-fill'},
                      {label: 'Social Media', icon: 'bi-instagram'},
                      {label: 'Content Creation', icon: 'bi-camera-video-fill'},
                      {label: 'Digital Marketing', icon: 'bi-graph-up-arrow'}
                    ].map((item, index) => (
                      <div key={index} className="col-6">
                        <div style={{
                          background: 'rgba(255,255,255,0.05)',
                          padding: '1rem',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          border: '1px solid rgba(255,255,255,0.1)'
                        }}>
                          <i className={`bi ${item.icon}`} style={{fontSize: '24px', color: '#ffff00'}}></i>
                          <span style={{color: '#fff', fontSize: '14px', fontWeight: '600'}}>{item.label}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <a href="#services" style={{
                    display: 'inline-block',
                    padding: '15px 40px',
                    background: 'linear-gradient(135deg, #ffff00, #ff9500)',
                    borderRadius: '30px',
                    color: '#000',
                    textDecoration: 'none',
                    fontWeight: '800',
                    fontSize: '16px',
                    boxShadow: '0 15px 40px rgba(255,255,0,0.4)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    Explore Services
                  </a>
                </div>
              </div>
              
              <div className="col-lg-5" data-aos="fade-left" data-aos-delay="200">
                <div style={{position: 'relative'}}>
                  {/* Decorative Elements */}
                  <div style={{
                    position: 'absolute',
                    top: '0',
                    right: '0',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, rgba(255,255,0,0.3), transparent)',
                    borderRadius: '50%',
                    filter: 'blur(80px)',
                    animation: 'pulse 4s ease-in-out infinite'
                  }}></div>
                  <div style={{
                    position: 'absolute',
                    bottom: '0',
                    left: '0',
                    width: '250px',
                    height: '250px',
                    background: 'radial-gradient(circle, rgba(255,0,153,0.3), transparent)',
                    borderRadius: '50%',
                    filter: 'blur(70px)',
                    animation: 'pulse 5s ease-in-out infinite reverse'
                  }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid - Masonry Style */}
        <section id="services" className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Creative Services</h2>
            <p>End-to-end digital creative solutions for modern brands</p>
          </div>

          <div className="container">
            <div className="row g-4">
              {/* Large Card - Branding */}
              <div className="col-lg-8" data-aos="fade-up" data-aos-delay="100">
                <div style={{
                  background: 'linear-gradient(135deg, rgba(255,255,0,0.15), rgba(255,153,0,0.05))',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '2px solid rgba(255,255,0,0.3)',
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-50px',
                    right: '-50px',
                    width: '200px',
                    height: '200px',
                    background: 'rgba(255,255,0,0.1)',
                    borderRadius: '50%',
                    filter: 'blur(40px)'
                  }}></div>
                  
                  <i className="bi bi-brush-fill" style={{fontSize: '64px', color: '#ffff00', marginBottom: '1.5rem', display: 'block'}}></i>
                  <h3 style={{color: '#ffff00', fontSize: '32px', fontWeight: '800', marginBottom: '1rem'}}>Branding & Identity Design</h3>
                  <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '16px', marginBottom: '1.5rem', lineHeight: '1.7'}}>
                    Create a memorable brand identity that resonates with your target audience and stands out in the market.
                  </p>
                  <div className="row g-3">
                    {['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy', 'Rebranding', 'Packaging Design'].map((item, index) => (
                      <div key={index} className="col-md-4">
                        <div style={{
                          background: 'rgba(0,0,0,0.3)',
                          padding: '0.8rem 1rem',
                          borderRadius: '10px',
                          fontSize: '13px',
                          color: '#fff',
                          fontWeight: '600',
                          textAlign: 'center',
                          border: '1px solid rgba(255,255,0,0.2)'
                        }}>
                          {item}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Small Card - Graphic Design */}
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="150">
                <div className="value-card-neon neon-border-magenta h-100 text-center">
                  <div className="value-card-glow"></div>
                  <i className="bi bi-images" style={{fontSize: '56px', color: '#ff00ff', marginBottom: '1rem', display: 'block'}}></i>
                  <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '1rem'}}>Graphic Design</h4>
                  <ul className="stat-list text-start">
                    <li>Poster & Flyer Design</li>
                    <li>Brochure & Catalog</li>
                    <li>Business Cards</li>
                    <li>Infographics</li>
                    <li>Presentation Decks</li>
                    <li>Print Materials</li>
                  </ul>
                </div>
              </div>

              {/* Small Card - Social Media */}
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="value-card-neon neon-border-cyan h-100 text-center">
                  <div className="value-card-glow"></div>
                  <i className="bi bi-instagram" style={{fontSize: '56px', color: '#00ffff', marginBottom: '1rem', display: 'block'}}></i>
                  <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '1rem'}}>Social Media Management</h4>
                  <ul className="stat-list text-start">
                    <li>Content Planning</li>
                    <li>Post Scheduling</li>
                    <li>Community Management</li>
                    <li>Social Media Ads</li>
                    <li>Analytics & Reports</li>
                    <li>Influencer Outreach</li>
                  </ul>
                </div>
              </div>

              {/* Large Card - Content Creation */}
              <div className="col-lg-8" data-aos="fade-up" data-aos-delay="250">
                <div style={{
                  background: 'linear-gradient(135deg, rgba(0,255,255,0.15), rgba(0,153,255,0.05))',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '2px solid rgba(0,255,255,0.3)',
                  height: '100%',
                  position: 'relative'
                }}>
                  <i className="bi bi-camera-video-fill" style={{fontSize: '64px', color: '#00ffff', marginBottom: '1.5rem', display: 'block'}}></i>
                  <h3 style={{color: '#00ffff', fontSize: '32px', fontWeight: '800', marginBottom: '1rem'}}>Content Creation & Production</h3>
                  <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '16px', marginBottom: '1.5rem', lineHeight: '1.7'}}>
                    Professional photo and video content that tells your brand story and engages your audience effectively.
                  </p>
                  <div className="row g-3">
                    {['Photography', 'Videography', 'Video Editing', 'Motion Graphics', 'Product Shoots', 'Event Coverage'].map((item, index) => (
                      <div key={index} className="col-md-4">
                        <div style={{
                          background: 'rgba(0,0,0,0.3)',
                          padding: '0.8rem 1rem',
                          borderRadius: '10px',
                          fontSize: '13px',
                          color: '#fff',
                          fontWeight: '600',
                          textAlign: 'center',
                          border: '1px solid rgba(0,255,255,0.2)'
                        }}>
                          {item}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Medium Card - Digital Marketing */}
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
                <div className="value-card-neon neon-border-orange h-100">
                  <div className="value-card-glow"></div>
                  <i className="bi bi-megaphone-fill" style={{fontSize: '56px', color: '#ff9500', marginBottom: '1rem', display: 'block'}}></i>
                  <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '1rem'}}>Digital Marketing</h4>
                  <ul className="stat-list">
                    <li>SEO Optimization</li>
                    <li>Google Ads Management</li>
                    <li>Facebook & Instagram Ads</li>
                    <li>Email Marketing Campaigns</li>
                    <li>Marketing Strategy</li>
                    <li>Conversion Optimization</li>
                  </ul>
                </div>
              </div>

              {/* Medium Card - Web Design */}
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="350">
                <div className="value-card-neon neon-border-green h-100">
                  <div className="value-card-glow"></div>
                  <i className="bi bi-laptop" style={{fontSize: '56px', color: '#00ff88', marginBottom: '1rem', display: 'block'}}></i>
                  <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '1rem'}}>Web & UI/UX Design</h4>
                  <ul className="stat-list">
                    <li>Website Design</li>
                    <li>Landing Pages</li>
                    <li>Mobile App UI Design</li>
                    <li>User Experience Design</li>
                    <li>Wireframing & Prototyping</li>
                    <li>Responsive Design</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Creative Process - Accordion Style */}
        <section className="section dark-background" style={{background: 'linear-gradient(180deg, #000 0%, #1a1400 50%, #000 100%)'}}>
          <div className="container section-title" data-aos="fade-up">
            <h2>Our Creative Process</h2>
            <p>A systematic approach to delivering exceptional creative work</p>
          </div>

          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10">
                {[
                  {
                    num: '1',
                    title: 'Discovery & Research',
                    desc: 'We dive deep into understanding your brand, target audience, competitors, and market trends to create data-driven creative strategies.',
                    icon: 'bi-search',
                    color: '#ffff00'
                  },
                  {
                    num: '2',
                    title: 'Strategy & Planning',
                    desc: 'Develop comprehensive creative briefs, content calendars, and campaign roadmaps aligned with your business objectives.',
                    icon: 'bi-lightbulb',
                    color: '#ff00ff'
                  },
                  {
                    num: '3',
                    title: 'Design & Creation',
                    desc: 'Our talented designers and content creators bring ideas to life with stunning visuals and compelling content.',
                    icon: 'bi-palette',
                    color: '#00ffff'
                  },
                  {
                    num: '4',
                    title: 'Review & Refinement',
                    desc: 'Collaborative feedback sessions to ensure every detail meets your expectations and brand standards.',
                    icon: 'bi-eye',
                    color: '#ff9500'
                  },
                  {
                    num: '5',
                    title: 'Delivery & Support',
                    desc: 'Final deliverables in all required formats with comprehensive brand guidelines and ongoing support.',
                    icon: 'bi-check-circle',
                    color: '#00ff88'
                  }
                ].map((step, index) => (
                  <div key={index} data-aos="fade-up" data-aos-delay={index * 100} style={{marginBottom: '1.5rem'}}>
                    <div style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '20px',
                      border: `1px solid ${step.color}30`,
                      overflow: 'hidden',
                      transition: 'all 0.3s'
                    }}>
                      <div style={{
                        padding: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2rem',
                        borderLeft: `5px solid ${step.color}`
                      }}>
                        <div style={{
                          width: '80px',
                          height: '80px',
                          background: `${step.color}20`,
                          borderRadius: '50%',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          border: `2px solid ${step.color}`
                        }}>
                          <span style={{fontSize: '24px', fontWeight: '900', color: step.color}}>{step.num}</span>
                        </div>
                        <div style={{flex: 1}}>
                          <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem'}}>
                            <i className={`bi ${step.icon}`} style={{fontSize: '28px', color: step.color}}></i>
                            <h4 style={{color: '#fff', fontSize: '24px', fontWeight: '700', marginBottom: '0'}}>{step.title}</h4>
                          </div>
                          <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '15px', marginBottom: '0', lineHeight: '1.7'}}>{step.desc}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Packages - Feature Comparison */}
        <section className="section dark-background">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Creative Packages</h2>
            <p>Tailored solutions for businesses of all sizes</p>
          </div>

          <div className="container">
            <div className="row g-4">
              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="100">
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: '20px',
                  padding: '2.5rem 2rem',
                  border: '2px solid rgba(255,255,0,0.3)',
                  height: '100%'
                }}>
                  <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                    <h6 style={{color: '#ffff00', fontSize: '14px', fontWeight: '700', letterSpacing: '2px', marginBottom: '1rem'}}>STARTER</h6>
                    <h3 style={{color: '#fff', fontSize: '36px', fontWeight: '900', marginBottom: '0.5rem'}}>Basic</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px'}}>Perfect for small businesses</p>
                  </div>
                  <ul style={{listStyle: 'none', padding: 0}}>
                    {[
                      'Logo Design',
                      'Business Card Design',
                      '10 Social Media Posts/month',
                      'Basic Brand Guidelines',
                      'Email Support'
                    ].map((item, i) => (
                      <li key={i} style={{
                        padding: '0.8rem 0',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <i className="bi bi-check-lg" style={{color: '#ffff00', fontSize: '18px'}}></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '12px',
                    background: 'rgba(255,255,0,0.1)',
                    border: '2px solid #ffff00',
                    borderRadius: '25px',
                    color: '#ffff00',
                    textDecoration: 'none',
                    fontWeight: '700',
                    marginTop: '2rem'
                  }}>
                    Get Started
                  </a>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="200">
                <div style={{
                  background: 'linear-gradient(135deg, rgba(255,0,255,0.1), rgba(255,0,153,0.05))',
                  borderRadius: '20px',
                  padding: '2.5rem 2rem',
                  border: '3px solid #ff00ff',
                  height: '100%',
                  position: 'relative',
                  boxShadow: '0 20px 60px rgba(255,0,255,0.3)'
                }}>
                  <div style={{
                    position: 'absolute',
                    top: '-15px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #ff00ff, #ff0099)',
                    padding: '8px 25px',
                    borderRadius: '20px',
                    fontSize: '12px',
                    fontWeight: '800',
                    color: '#fff'
                  }}>
                    MOST POPULAR
                  </div>
                  <div style={{textAlign: 'center', marginBottom: '2rem', paddingTop: '1rem'}}>
                    <h6 style={{color: '#ff00ff', fontSize: '14px', fontWeight: '700', letterSpacing: '2px', marginBottom: '1rem'}}>PROFESSIONAL</h6>
                    <h3 style={{color: '#fff', fontSize: '36px', fontWeight: '900', marginBottom: '0.5rem'}}>Business</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px'}}>For growing companies</p>
                  </div>
                  <ul style={{listStyle: 'none', padding: 0}}>
                    {[
                      'Complete Brand Identity',
                      'Marketing Collaterals',
                      '30 Social Media Posts/month',
                      'Content Calendar',
                      '2 Video Edits/month',
                      'Comprehensive Guidelines',
                      'Priority Support'
                    ].map((item, i) => (
                      <li key={i} style={{
                        padding: '0.8rem 0',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <i className="bi bi-check-lg" style={{color: '#ff00ff', fontSize: '18px'}}></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '12px',
                    background: 'linear-gradient(135deg, #ff00ff, #ff0099)',
                    borderRadius: '25px',
                    color: '#fff',
                    textDecoration: 'none',
                    fontWeight: '700',
                    marginTop: '2rem',
                    boxShadow: '0 10px 30px rgba(255,0,255,0.4)'
                  }}>
                    Get Started
                  </a>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="300">
                <div style={{
                  background: 'rgba(255,255,255,0.02)',
                  borderRadius: '20px',
                  padding: '2.5rem 2rem',
                  border: '2px solid rgba(0,255,255,0.3)',
                  height: '100%'
                }}>
                  <div style={{textAlign: 'center', marginBottom: '2rem'}}>
                    <h6 style={{color: '#00ffff', fontSize: '14px', fontWeight: '700', letterSpacing: '2px', marginBottom: '1rem'}}>PREMIUM</h6>
                    <h3 style={{color: '#fff', fontSize: '36px', fontWeight: '900', marginBottom: '0.5rem'}}>Enterprise</h3>
                    <p style={{color: 'rgba(255,255,255,0.7)', fontSize: '14px'}}>For established brands</p>
                  </div>
                  <ul style={{listStyle: 'none', padding: 0}}>
                    {[
                      'Full Branding Suite',
                      'Unlimited Designs',
                      '60 Social Media Posts/month',
                      'Campaign Management',
                      'Video Production',
                      'Dedicated Account Manager',
                      '24/7 Support',
                      'Monthly Strategy Sessions'
                    ].map((item, i) => (
                      <li key={i} style={{
                        padding: '0.8rem 0',
                        borderBottom: '1px solid rgba(255,255,255,0.05)',
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px'
                      }}>
                        <i className="bi bi-check-lg" style={{color: '#00ffff', fontSize: '18px'}}></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '12px',
                    background: 'rgba(0,255,255,0.1)',
                    border: '2px solid #00ffff',
                    borderRadius: '25px',
                    color: '#00ffff',
                    textDecoration: 'none',
                    fontWeight: '700',
                    marginTop: '2rem'
                  }}>
                    Get Started
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section - Creative Layout */}
        <section id="contact" className="section dark-background" style={{background: 'linear-gradient(135deg, #1a0a00 0%, #2d1a00 50%, #1a0a00 100%)'}}>
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6" data-aos="fade-right">
                <h2 style={{fontSize: '48px', fontWeight: '900', color: '#fff', marginBottom: '1.5rem', lineHeight: '1.2'}}>
                  Let's Create Something <span style={{color: '#ffff00'}}>Amazing</span> Together
                </h2>
                <p style={{fontSize: '18px', color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', lineHeight: '1.8'}}>
                  Ready to elevate your brand with exceptional creative work? Our team is excited to bring your vision to life.
                </p>
                <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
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
              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div style={{
                  background: 'rgba(255,255,255,0.05)',
                  padding: '3rem',
                  borderRadius: '25px',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}>
                  <h4 style={{color: '#ffff00', fontSize: '20px', fontWeight: '700', marginBottom: '1.5rem'}}>Quick Facts</h4>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
                    {[
                      {num: '5+', label: 'Years Experience'},
                      {num: '200+', label: 'Brands Served'},
                      {num: '1000+', label: 'Projects Completed'},
                      {num: '99%', label: 'Client Satisfaction'}
                    ].map((stat, index) => (
                      <div key={index}>
                        <h3 style={{fontSize: '32px', fontWeight: '900', color: '#ffff00', marginBottom: '0.3rem'}}>{stat.num}</h3>
                        <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '14px', marginBottom: '0'}}>{stat.label}</p>
                      </div>
                    ))}
                  </div>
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

