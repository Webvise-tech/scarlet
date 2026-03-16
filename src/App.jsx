import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a href="#" className="logo">Scarlet</a>
        <nav>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#map">Find us</a>
        </nav>
      </header>

      <section className="hero" style={{ backgroundImage: `url(${heroImg})` }}>
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-content">
          <h1>Scarlet</h1>
          <p className="hero-tagline">Where flavor meets elegance</p>
          <a href="#contact" className="cta">Reserve a table</a>
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-inner">
          <h2>About us</h2>
          <p className="about-lead">
            At Scarlet we bring together bold flavors and warm hospitality in a setting designed for memorable moments.
          </p>
          <p>
            Our kitchen focuses on seasonal ingredients and time-honored techniques, with a menu that changes to reflect the best of each season. Whether you're here for a quiet dinner or a celebration, we aim to make every visit feel special.
          </p>
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="contact-inner">
          <h2>Contact us</h2>
          <div className="contact-grid">
            <div className="contact-card">
              <span className="contact-label">Address</span>
              <p>123 Scarlet Lane<br />Your City, ST 12345</p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Phone</span>
              <p><a href="tel:+15551234567">+1 (555) 123-4567</a></p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Email</span>
              <p><a href="mailto:hello@scarlet-restaurant.com">hello@scarlet-restaurant.com</a></p>
            </div>
            <div className="contact-card">
              <span className="contact-label">Hours</span>
              <p>Mon – Thu: 5pm – 10pm<br />Fri – Sun: 12pm – 10pm</p>
            </div>
          </div>
        </div>
      </section>

      <section id="map" className="map-section">
        <h2>Find us</h2>
        <div className="map-wrap">
          <iframe
            title="Scarlet Restaurant location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-0.1276%2C51.5073%2C-0.1200%2C51.5110&layer=mapnik&marker=51.5092%2C-0.1238"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <p className="footer-logo">Scarlet</p>
          <p className="footer-copy">© {new Date().getFullYear()} Scarlet Restaurant. All rights reserved.</p>
          <nav className="footer-nav">
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
            <a href="#map">Map</a>
          </nav>
        </div>
      </footer>
    </>
  )
}

export default App
