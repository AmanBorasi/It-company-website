import React from 'react'

export default function Contact() {
  return (
    <section className="section-wrapper contact-page">

      {/* HEADER */}
      <div className="container center">
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          Tell us about your project & we will get back within 24 hours
        </p>
      </div>

      {/* CONTACT + FORM */}
      <div className="container contact-layout" style={{ marginTop: 50 }}>
        
        {/* CONTACT INFO */}
        <div className="contact-info">
          <h3 className="info-title">Talk To Our Team</h3>
          <p className="info-text">We’d love to hear from you!</p>

          <div className="info-item">
            📩 <span>contact@a2tech.example</span>
          </div>
          <div className="info-item">
            📞 <span>+1 234 567 890</span>
          </div>
          <div className="info-item">
            📍 <span>Indore, India</span>
          </div>

          <p className="small-note">
            Business Hours: Mon - Sat • 10:00 AM - 7:00 PM
          </p>

          <div className="social-links">
            <a href="#">🌐 Website</a>
            <a href="#">💼 LinkedIn</a>
            <a href="#">🐦 Twitter</a>
          </div>
        </div>

        {/* FORM */}
        <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
          <input placeholder="Your Name" required />
          <input placeholder="Email Address" type="email" required />
          <input placeholder="Phone Number" type="text" />
          <textarea placeholder="Tell us your requirements..." rows={6} required />

          <button className="btn btn-primary" type="submit">
            Send Message →
          </button>

          <p className="privacy-text">We respect your privacy. No spam ever.</p>
        </form>

      </div>

      {/* CTA */}
      <div className="container center" style={{ marginTop: 80 }}>
        <h2 className="section-title">Prefer a Call?</h2>
        <p className="section-subtitle">
          Schedule a meeting at your convenient time.
        </p>
        <a className="btn btn-outline" href="#">
          Book a Call 📅
        </a>
      </div>

    </section>
  )
}
