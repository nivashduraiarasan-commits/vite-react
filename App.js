import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 70;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });

    setTimeout(() => {
      setFormSubmitted(false);
    }, 5000);
  };

  const features = [
    {
      icon: '🥬',
      title: 'VELMURUGAN MALIKAI',
      description: 'Hand-picked quality and best groceries at your doorstep.'
    },
    {
      icon: '🚚',
      title: 'Fast Delivery',
      description: 'Same-day delivery available! Order before noon for same-day delivery.'
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Competitive pricing with weekly deals and discounts. Save more on bulk purchases.'
    },
    {
      icon: '✅',
      title: 'Quality Assured',
      description: '100% quality guarantee on all products. Not satisfied? Get a full refund.'
    }
  ];

  const testimonials = [
    {
      name: 'Nivash Duraiarasan',
      role: 'Regular Customer',
      rating: 5,
      text: 'Absolutely love VELMURUGAN MALIKAI! The vegetables are always fresh, and the delivery is super fast.',
      initial: 'N'
    },
    {
      name: 'Akila',
      role: 'Home Chef',
      rating: 5,
      text: 'As a home chef, quality ingredients are crucial. VELMURUGAN MALIKAI never disappoints!',
      initial: 'R'
    },
    {
      name: 'Mohana',
      role: 'Working Mom',
      rating: 5,
      text: 'VELMURUGAN MALIKAI has been a lifesaver for my busy family. Always fresh and reliable.',
      initial: 'V'
    }
  ];

  return (
    <>
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">🥗 VELMURUGAN MALIKAI</div>
          <ul className="nav-links">
            <li><a onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a onClick={() => scrollToSection('features')}>Features</a></li>
            <li><a onClick={() => scrollToSection('about')}>About</a></li>
            <li><a onClick={() => scrollToSection('testimonials')}>Testimonials</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
          <button className="mobile-menu-btn">☰</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Fresh Groceries Delivered to Your Doorstep</h1>
          <p className="hero-tagline">
            Experience the finest quality produce, dairy, and essentials delivered fresh daily.
          </p>
          <button className="cta-button" onClick={() => scrollToSection('contact')}>
            Get Started Today
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <h2 className="section-title">Why Choose VELMURUGAN MALIKAI?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-container">
          <div className="about-content">
            <h2>About VELMURUGAN MALIKAI</h2>
            <p>
              Founded in 2002, Velmurugan Malikai has been committed to bringing the freshest, highest-quality
              groceries directly to your home. We partner with branded and trusted suppliers to ensure every
              product meets our strict quality standards.
            </p>
            <p>
              Our mission is simple: make healthy eating accessible, affordable, and convenient for everyone.
            </p>
            <div className="stats-grid">
              <div className="stat-card"><span className="stat-number">10K+</span><span className="stat-label">Happy Customers</span></div>
              <div className="stat-card"><span className="stat-number">23+</span><span className="stat-label">Years in Business</span></div>
              <div className="stat-card"><span className="stat-number">5000+</span><span className="stat-label">Products Available</span></div>
              <div className="stat-card"><span className="stat-number">24/7</span><span className="stat-label">Support</span></div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-image-placeholder">🛒</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="testimonials-container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card fade-in" style={{ animationDelay: `${index * 0.15}s` }}>
                <div className="quote-icon">\"</div>
                <div className="stars">{'⭐'.repeat(testimonial.rating)}</div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.initial}</div>
                  <div className="author-info">
                    <h4>{testimonial.name}</h4>
                    <p>{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p>Have questions or need help? We’re here for you!</p>

            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-item-content">
                  <h4>Address</h4>
                  <p>
                    <a
                      href="https://www.google.com/maps?q=Velmurugan+Malikai,+Karur+Road,+Vaiyapatty,+Manaparai,+Trichy+621315"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      Karthik Sivaji, Velmurugan Malikai, Karur Road,<br />
                      Vaiyapatty, Manaparai, Trichy - 621315
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div className="contact-item-content">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+919751042828" className="contact-link">
                      +91 97510 42828
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div className="contact-item-content">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:support@velmuruganmalikai.com" className="contact-link">support@velmuruganmalikai.com</a><br />
                    <a href="mailto:info@velmuruganmalikai.com" className="contact-link">info@velmuruganmalikai.com</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">🕒</div>
                <div className="contact-item-content">
                  <h4>Business Hours</h4>
                  <p>Mon–Sat: 8:00 AM - 10:00 PM<br />Sun: 9:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form">
            {formSubmitted && <div className="success-message">✓ Thank you! Your message has been sent successfully.</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} />
              </div>
              <div className="form-group">
                <label>Message *</label>
                <textarea name="message" value={formData.message} onChange={handleInputChange} required />
              </div>
              <button type="submit" className="submit-button">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3>🥗 VELMURUGAN MALIKAI</h3>
            <p>Your trusted partner for fresh, quality groceries delivered with care.</p>
            <div className="social-links">
              <a href="#" className="social-link">f</a>
              <a href="#" className="social-link">𝕏</a>
              <a href="#" className="social-link">📷</a>
              <a href="#" className="social-link">in</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a onClick={() => scrollToSection('home')}>Home</a></li>
              <li><a onClick={() => scrollToSection('features')}>Features</a></li>
              <li><a onClick={() => scrollToSection('about')}>About Us</a></li>
              <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Customer Service</h3>
            <ul className="footer-links">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Delivery Info</a></li>
              <li><a href="#">Return Policy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Privacy</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe for special offers & updates!</p>
            <form style={{ marginTop: '1rem' }}>
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 Velmurugan Malikai. All rights reserved. Made with 💚 for healthy living.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
