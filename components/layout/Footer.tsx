"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer id="footer" className="footer">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <Link href="/" className="d-flex align-items-center">
              <span style={{fontSize: '20px', fontWeight: 700, color: '#1e40af'}}>Smart Digital Creative</span>
            </Link>
            <div className="footer-contact pt-3">
              <p className="mb-1"><strong>Smart Digital Creative Management & Resources</strong></p>
              <p className="mb-1">(202303326459 / 003562257-U)</p>
              <p className="mb-1">Suite: 33-01, 33rd Floor</p>
              <p className="mb-1">Menara Keck Seng</p>
              <p className="mb-1">203 Jalan Bukit Bintang</p>
              <p className="mb-2">55100 Kuala Lumpur, Malaysia</p>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><i className="bi bi-chevron-right"></i> <Link href="/">Home</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/about">About Us</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/portfolio">Portfolio</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/shop">Shop</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-3 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><i className="bi bi-chevron-right"></i> <Link href="/services/event-management">Event Management</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/services/online-registration">Online Registration</Link></li>
              <li><i className="bi bi-chevron-right"></i> <Link href="/services/digital-creative">Digital Creative</Link></li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-12">
            <h4>Connect With Us</h4>
            <p className="mb-3">Get in touch for event management and digital creative solutions.</p>
            <div className="social-links d-flex">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" title="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" title="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="mailto:info@smartcreative.my" title="Email"><i className="bi bi-envelope"></i></a>
              <a href="https://wa.me/60123456789" target="_blank" rel="noopener noreferrer" title="WhatsApp"><i className="bi bi-whatsapp"></i></a>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container copyright text-center mt-4">
        <p>© <span>{currentYear}</span> <strong className="px-1 sitename">Smart Digital Creative Management & Resources</strong> <span>All Rights Reserved</span></p>
      </div>
    </footer>
  );
}

