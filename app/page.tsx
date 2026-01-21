import Image from "next/image";
import Topbar from "@/components/layout/Topbar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./home-dark.css";

export default function Home() {
  return (
    <>
      <Topbar />
      <Header />
      <main className="main">
        {/* Hero Section */}
        <section 
          id="hero" 
          className="hero section dark-background"
        >
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <div className="row gy-4">
              <div className="col-lg-6 order-2 order-lg-1 d-flex flex-column justify-content-center" data-aos="zoom-out">
                <h1 className="with-separator">Innovate, Create & Manage</h1>
                <p className="text-justify">&quot;Your Vision, Our Expertise.&quot; We are dedicated to transforming your ideas into impactful realities through exceptional event management, seamless online registration solutions, and captivating digital creative services. Partner with us to achieve your goals with precision and flair.</p>
                <div className="d-flex">
                  <a href="#services" className="btn-get-started">Our Services</a>
                  <a href="#about" className="btn-watch-video d-flex align-items-center"><i className="bi bi-arrow-right-circle"></i><span>About Us</span></a>
                </div>
              </div>
              <div className="col-lg-6 order-1 order-lg-2 hero-img d-flex justify-content-end" data-aos="zoom-out" data-aos-delay="200">
                <div style={{ maxWidth: '85%', marginRight: '0' }}>
                  <Image src="/assets/img/home-hero.png" className="img-fluid animated" alt="Smart Digital Creative - Solutions Provider" width={800} height={600} priority unoptimized />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section - Who We Are (Dark, Elegant, No Neon) */}
        <section id="about" className="section dark-background about-section">
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">About Us</h2>
            <p>Delivering excellence in digital creative solutions</p>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-lg-12" data-aos="fade-up">
                <h3 className="mb-4 text-center">Who We Are</h3>
                <div className="mb-4">
                  <p className="text-justify mb-4">
                    <em>Smart Digital Creative Management &amp; Resources</em> is at the forefront of delivering excellence in digital creative solutions. With a passionate team dedicated to innovation and creativity, we specialize in a wide array of event management services including youth events, sports events, corporate events, and training services.
                  </p>
                  <p className="text-justify mb-4">
                    <em>Smart Digital Creative Management &amp; Resources</em> is a registered company based in Sibu, Sarawak, Malaysia. We operate under the Companies Commission of Malaysia (SSM) according to the Business Registration Act 1956 (Act 197), with registration number 202303326459 (003562257-U).
                  </p>

                  <div className="row mb-4">
                    <div className="col-md-6 mb-3" data-aos="fade-up" data-aos-delay="100">
                      <div className="p-4 h-100" style={{ backgroundColor: 'rgba(71, 178, 228, 0.1)', borderLeft: '4px solid var(--accent-color)' }}>
                        <h5 className="mb-2"><em>A. Youth Event Management Strategies</em></h5>
                        <p className="mb-0 small">
                          Tailored strategies that foster community involvement, creativity, and fun, creating memorable and impactful experiences that encourage participation and collaboration among young people.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3" data-aos="fade-up" data-aos-delay="150">
                      <div className="p-4 h-100" style={{ backgroundColor: 'rgba(71, 178, 228, 0.1)', borderLeft: '4px solid var(--accent-color)' }}>
                        <h5 className="mb-2"><em>B. Sports Event Management</em></h5>
                        <p className="mb-0 small">
                          Comprehensive planning for sports events, ensuring seamless logistics, marketing, and sponsorship to promote sportsmanship and community spirit.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3" data-aos="fade-up" data-aos-delay="200">
                      <div className="p-4 h-100" style={{ backgroundColor: 'rgba(71, 178, 228, 0.1)', borderLeft: '4px solid var(--accent-color)' }}>
                        <h5 className="mb-2"><em>C. Corporate Event Management</em></h5>
                        <p className="mb-0 small">
                          Corporate retreats, product launches, and conferences that align with business objectives and deliver lasting impressions.
                        </p>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3" data-aos="fade-up" data-aos-delay="250">
                      <div className="p-4 h-100" style={{ backgroundColor: 'rgba(71, 178, 228, 0.1)', borderLeft: '4px solid var(--accent-color)' }}>
                        <h5 className="mb-2"><em>D. Training Services</em></h5>
                        <p className="mb-0 small">
                          Impactful training solutions that develop skills, promote digital literacy, and inspire innovation across diverse sectors.
                        </p>
                      </div>
                    </div>
                  </div>

                  <h4 className="mb-3 mt-5">Our Idea</h4>
                  <p className="text-justify mb-4">
                    Smart Digital Creative Management &amp; Resources aligns its ideas with the Malaysian Ministry of Youth and Sports (KBS) National Strategic Plan 2020 – 2025 by focusing on fostering digital innovation in the youth sector. We contribute by offering digital marketing training, creative workshops, and resource management solutions that equip young Malaysians with skills needed in the digital economy while supporting sports and community engagement initiatives.
                  </p>

                  <div className="row g-4 mt-4">
                    <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
                      <div className="stat-card neon-border-cyan h-100">
                        <div className="stat-card-glow"></div>
                        <div className="text-center mb-3">
                          <i className="bi bi-diagram-3" style={{ fontSize: '42px', color: 'var(--accent-color)' }}></i>
                        </div>
                        <h5 className="mb-3 stat-card-title"><em>A. Management Development</em></h5>
                        <ul className="stat-list small text-start">
                          <li><strong>Consultation + Management:</strong> Governance-first advisory that keeps every initiative transparent.</li>
                          <li><strong>Good Governance Module:</strong> Frameworks that ensure accountable, integrity-driven delivery.</li>
                          <li><strong>Creative + Team Branding:</strong> Memorable identities that resonate with your audiences.</li>
                          <li><strong>Strategic Partnership + Marketing:</strong> Alliances and campaigns that extend your reach.</li>
                          <li><strong>Audit + Financial Programs:</strong> Financial stewardship that keeps projects sustainable.</li>
                        </ul>
                      </div>
                    </div>
                    <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
                      <div className="stat-card neon-border-magenta h-100">
                        <div className="stat-card-glow"></div>
                        <div className="text-center mb-3">
                          <i className="bi bi-people-fill" style={{ fontSize: '42px', color: '#ff00ff' }}></i>
                        </div>
                        <h5 className="mb-3 stat-card-title"><em>B. Youth and Sports Development</em></h5>
                        <div className="row g-4">
                          <div className="col-md-6">
                            <div className="p-4 h-100 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                              <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255, 255, 255, 0.08)' }}>
                                  <i className="bi bi-lightning-charge" style={{ color: 'var(--accent-color)' }}></i>
                                </div>
                                <h6 className="text-uppercase small mb-0"><em>B.1 Youth Development Programs</em></h6>
                              </div>
                              <p className="mb-3 small">Holistic initiatives that nurture life skills, personal growth, and community engagement.</p>
                              <ul className="stat-list small">
                                <li><strong>Life Skills Workshops:</strong> Goal setting, time management, and financial literacy.</li>
                                <li><strong>Leadership &amp; Civic Engagement:</strong> Communication, teamwork, and community service projects.</li>
                                <li><strong>Health &amp; Wellness Initiatives:</strong> Mental health awareness, coping strategies, fitness, and nutrition.</li>
                                <li><strong>Educational Support:</strong> Tutoring, mentoring, and scholarship pathways.</li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="p-4 h-100 rounded-4" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                              <div className="d-flex align-items-center gap-2 mb-3">
                                <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', backgroundColor: 'rgba(255, 255, 255, 0.08)' }}>
                                  <i className="bi bi-trophy-fill" style={{ color: '#ff00ff' }}></i>
                                </div>
                                <h6 className="text-uppercase small mb-0"><em>B.2 Sports Development</em></h6>
                              </div>
                              <p className="mb-3 small">Programs that build athletic excellence, teamwork, and healthy lifestyles.</p>
                              <ul className="stat-list small">
                                <li><strong>Training:</strong> Digital and AI training, youth and social development, plus certification for coaches.</li>
                                <li><strong>Youth Sports Leagues:</strong> Inclusive community leagues and tournaments at every level.</li>
                                <li><strong>Infrastructure &amp; Resources:</strong> Facility partnerships and equipment grants.</li>
                                <li><strong>Health &amp; Nutrition:</strong> Nutrition education, injury prevention, and safety protocols.</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 mb-5" data-aos="zoom-in" data-aos-delay="150">
                    <div className="stat-card neon-border-blue">
                      <div className="stat-card-glow"></div>
                      <div className="d-flex align-items-center justify-content-center gap-3 mb-3">
                        <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '54px', height: '54px', backgroundColor: 'rgba(71, 178, 228, 0.15)' }}>
                          <i className="bi bi-stars" style={{ fontSize: '28px', color: 'var(--accent-color)' }}></i>
                        </div>
                        <h5 className="mb-0 text-uppercase letter-spacing-1">Conclusion</h5>
                      </div>
                      <p className="text-justify mb-3">
                        Integrating youth development programs with sports development initiatives cultivates well-rounded individuals who excel in both arenas. Through purposeful collaborations with local schools, sports organizations, and community centers, we help build a generation equipped for lifelong success.
                      </p>
                      <ul className="stat-list small text-start">
                        <li><strong>Holistic Outcomes:</strong> Skills, health, and community engagement developed in tandem.</li>
                        <li><strong>Collaborative Ecosystem:</strong> Strategic partnerships expand access to impactful programs.</li>
                        <li><strong>Sustainable Growth:</strong> Empowering youth pathways that inspire excellence on and off the field.</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5" data-aos="zoom-in">
                    <div className="stat-card neon-border-teal text-center">
                      <div className="stat-card-glow"></div>
                      <h4 className="mb-3 stat-card-title">Our Motto</h4>
                      <h5 className="mb-3 text-teal"><em>Toward Digital Lifestyle</em></h5>
                      <p className="mb-0">At Smart Digital Creative, we embrace technology as a cornerstone of modern living, guiding clients and communities toward a digital lifestyle that fosters creativity and efficiency.</p>
                    </div>
                  </div>

                  <div className="mt-4" data-aos="zoom-in" data-aos-delay="100">
                    <div className="stat-card neon-border-yellow text-center">
                      <div className="stat-card-glow"></div>
                      <h4 className="mb-3 stat-card-title">Our Slogan</h4>
                      <h5 className="mb-3 text-yellow"><em>Innovate, Create &amp; Manage</em></h5>
                      <p className="mb-0">Through innovation and creativity, we manage projects that not only meet but exceed expectations, delivering success in every endeavor.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Mission Section (Dark with Floating Animation & Neon Cards) */}
        <section id="mission" className="section dark-background parallax-section mission-section">
          <div className="floating-shapes"></div>
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Our Mission</h2>
            <p>Empowering excellence through innovation and dedication</p>
          </div>

          <div className="container" style={{position: 'relative', zIndex: 2}}>
            <div className="row gy-4 mb-5">
              <div className="col-lg-12 text-center mb-4" data-aos="fade-up">
                <p className="mb-5" style={{color: 'rgba(255,255,255,0.9)', maxWidth: '800px', margin: '0 auto 3rem', fontSize: '18px'}}>To empower businesses and organizations with innovative event management, seamless online registration platforms, and captivating digital creative solutions that transform visions into reality.</p>
              </div>
            </div>

            <div className="row gy-4">
              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="100">
                <div className="neon-card neon-card-cyan h-100">
                  <div className="text-center mb-3">
                    <i className="bi bi-trophy neon-icon" style={{fontSize: '48px'}}></i>
                  </div>
                  <h4 className="text-center mb-3 glow-text">Maximize Potential</h4>
                  <p className="text-center">Enhanced the people/teams potential to the limits through innovative strategies and continuous development.</p>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="200">
                <div className="neon-card neon-card-magenta h-100">
                  <div className="text-center mb-3">
                    <i className="bi bi-house-heart neon-icon-magenta" style={{fontSize: '48px'}}></i>
                  </div>
                  <h4 className="text-center mb-3" style={{color: '#ff00ff', textShadow: '0 0 10px rgba(255,0,255,0.8)'}}>Welcoming Environment</h4>
                  <p className="text-center">Provide a welcoming environment and facilities for the communities/teams to improve their overall capacity of potential.</p>
                </div>
              </div>

              <div className="col-lg-4" data-aos="zoom-in" data-aos-delay="300">
                <div className="neon-card neon-card-yellow h-100">
                  <div className="text-center mb-3">
                    <i className="bi bi-mortarboard neon-icon-yellow" style={{fontSize: '48px'}}></i>
                  </div>
                  <h4 className="text-center mb-3" style={{color: '#ffff00', textShadow: '0 0 10px rgba(255,255,0,0.8)'}}>Excellence Education</h4>
                  <p className="text-center">Educate our clients on the importance of keeping teams excellent and relevant&mdash;it&rsquo;s about challenging your mind and aiming to become a better team or organization in the future.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision Section (Dark with Gradient Cards - UNIQUE DESIGN) */}
        <section id="vision" className="section dark-background vision-section">
          <div className="vision-glow vision-glow-1"></div>
          <div className="vision-glow vision-glow-2"></div>
          
          <div className="container section-title" data-aos="fade-up">
            <h2 className="hollow-title">Our Vision</h2>
            <p>Leading the future of creative digital management</p>
          </div>

          <div className="container" style={{position: 'relative', zIndex: 2}}>
            <div className="row gy-4 justify-content-center">
              <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
                <div className="vision-card gradient-card-blue h-100">
                  <div className="vision-card-icon">
                    <i className="bi bi-lightbulb" style={{fontSize: '64px'}}></i>
                  </div>
                  <div className="vision-card-content">
                    <h3 className="mb-3">Innovation Leader</h3>
                    <p className="mb-0">To be recognized as Malaysia&rsquo;s most innovative digital creative and event management company by 2030, setting industry standards and pioneering breakthrough solutions.</p>
                  </div>
                  <div className="vision-card-overlay"></div>
                </div>
              </div>
              
              <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
                <div className="vision-card gradient-card-purple h-100">
                  <div className="vision-card-icon">
                    <i className="bi bi-people" style={{fontSize: '64px'}}></i>
                  </div>
                  <div className="vision-card-content">
                    <h3 className="mb-3">Client Partnership</h3>
                    <p className="mb-0">Building long-term relationships through trust, transparency, and consistent delivery of exceptional results that exceed expectations.</p>
                  </div>
                  <div className="vision-card-overlay"></div>
                </div>
              </div>
              
              <div className="col-lg-8" data-aos="fade-up" data-aos-delay="300">
                <div className="vision-card gradient-card-teal h-100">
                  <div className="vision-card-icon">
                    <i className="bi bi-globe-asia-australia" style={{fontSize: '72px'}}></i>
                  </div>
                  <div className="vision-card-content">
                    <h3 className="mb-3">Regional Expansion</h3>
                    <p className="mb-0">Expanding our reach across Southeast Asia while maintaining our commitment to quality and innovation. We aim to become the region&rsquo;s premier digital creative management partner, delivering world-class solutions to diverse markets.</p>
                  </div>
                  <div className="vision-card-overlay"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Value Section (Dark Animated) */}
        <section id="value" className="section alt-dark-background value-animated">
          <div className="value-float value-float-1"><i className="bi bi-star"></i></div>
          <div className="value-float value-float-2"><i className="bi bi-award"></i></div>
          <div className="value-float value-float-3"><i className="bi bi-gem"></i></div>

          <div className="container section-title" data-aos="fade-up">
            <h2>Our Value</h2>
            <p>The principles that guide everything we do</p>
          </div>

          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="100">
                <div className="value-card-neon neon-border-blue text-center h-100">
                  <div className="value-card-glow"></div>
                  <div className="value-icon-wrapper">
                    <i className="bi bi-shield-check value-icon"></i>
                  </div>
                  <h5 className="mb-3 value-title">Integrity</h5>
                  <p>Upholding honesty and strong moral principles in all our business dealings.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="200">
                <div className="value-card-neon neon-border-green text-center h-100">
                  <div className="value-card-glow"></div>
                  <div className="value-icon-wrapper">
                    <i className="bi bi-trophy value-icon"></i>
                  </div>
                  <h5 className="mb-3 value-title">Excellence</h5>
                  <p>Striving for the highest standards in every project we undertake.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="300">
                <div className="value-card-neon neon-border-orange text-center h-100">
                  <div className="value-card-glow"></div>
                  <div className="value-icon-wrapper">
                    <i className="bi bi-lightbulb value-icon"></i>
                  </div>
                  <h5 className="mb-3 value-title">Innovation</h5>
                  <p>Continuously seeking new and creative ways to solve challenges.</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6" data-aos="zoom-in" data-aos-delay="400">
                <div className="value-card-neon neon-border-red text-center h-100">
                  <div className="value-card-glow"></div>
                  <div className="value-icon-wrapper">
                    <i className="bi bi-heart value-icon"></i>
                  </div>
                  <h5 className="mb-3 value-title">Passion</h5>
                  <p>Bringing enthusiasm and dedication to every client engagement.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Objectives Section (Light) */}
        <section className="section light-background">
          <div className="container section-title" data-aos="fade-up">
            <h2>Our Objectives</h2>
            <p>Strategic goals driving our success</p>
          </div>

          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
                <div className="d-flex align-items-start mb-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', backgroundColor: 'var(--accent-color)'}}>
                      <i className="bi bi-1-circle" style={{fontSize: '32px', color: 'white'}}></i>
                    </div>
                  </div>
                  <div className="ms-4">
                    <h5 className="mb-2">Deliver Outstanding Service</h5>
                    <p className="mb-0">Ensure 100% client satisfaction through professional event management and creative solutions.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
                <div className="d-flex align-items-start mb-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', backgroundColor: 'var(--accent-color)'}}>
                      <i className="bi bi-2-circle" style={{fontSize: '32px', color: 'white'}}></i>
                    </div>
                  </div>
                  <div className="ms-4">
                    <h5 className="mb-2">Innovate Continuously</h5>
                    <p className="mb-0">Stay ahead of industry trends with cutting-edge digital registration and management platforms.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
                <div className="d-flex align-items-start mb-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', backgroundColor: 'var(--accent-color)'}}>
                      <i className="bi bi-3-circle" style={{fontSize: '32px', color: 'white'}}></i>
                    </div>
                  </div>
                  <div className="ms-4">
                    <h5 className="mb-2">Build Strong Partnerships</h5>
                    <p className="mb-0">Foster long-term relationships with clients, vendors, and stakeholders.</p>
                  </div>
                </div>
              </div>

              <div className="col-lg-6" data-aos="fade-up" data-aos-delay="400">
                <div className="d-flex align-items-start mb-4">
                  <div className="flex-shrink-0">
                    <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', backgroundColor: 'var(--accent-color)'}}>
                      <i className="bi bi-4-circle" style={{fontSize: '32px', color: 'white'}}></i>
                    </div>
                  </div>
                  <div className="ms-4">
                    <h5 className="mb-2">Expand Market Reach</h5>
                    <p className="mb-0">Grow our presence across Malaysia and expand into regional markets.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Overview Section */}
        <section id="services" className="services section dark-background neon-section">
          <div className="container section-title" data-aos="fade-up">
            <h2>Our Services</h2>
            <p>Comprehensive solutions tailored to your needs</p>
          </div>
          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-4 col-md-6" data-aos="flip-left" data-aos-delay="100">
                <div className="service-card-neon neon-border-cyan">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-calendar-event"></i>
                  </div>
                  <h3 className="service-title">Event Management</h3>
                  <p>Professional event planning and coordination for corporate events, conferences, and community gatherings.</p>
                  <a href="/services/event-management" className="service-link">Learn more <i className="bi bi-arrow-right"></i></a>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="flip-left" data-aos-delay="200">
                <div className="service-card-neon neon-border-magenta">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-laptop"></i>
                  </div>
                  <h3 className="service-title">Online Registration</h3>
                  <p>Seamless registration platforms for events, memberships, and participant management systems.</p>
                  <a href="/services/online-registration" className="service-link">Learn more <i className="bi bi-arrow-right"></i></a>
                </div>
              </div>
              <div className="col-lg-4 col-md-6" data-aos="flip-left" data-aos-delay="300">
                <div className="service-card-neon neon-border-yellow">
                  <div className="service-glow"></div>
                  <div className="service-icon-wrapper">
                    <i className="bi bi-palette"></i>
                  </div>
                  <h3 className="service-title">Digital Creative</h3>
                  <p>Creative design, branding, social media management, and digital marketing solutions.</p>
                  <a href="/services/digital-creative" className="service-link">Learn more <i className="bi bi-arrow-right"></i></a>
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
