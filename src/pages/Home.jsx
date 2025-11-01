import React from 'react'

export default function Home() {
  return (
    <section className="hero section-wrapper center">
      <div className="container">

        {/* HERO */}
        <h1 className="hero-title">We craft beautiful digital products</h1>
        <p className="hero-sub">
          Modern web applications, reliable cloud infrastructure, and user-focused design
          for growth-minded teams.
        </p>
        <div className="hero-buttons">
          <a className="btn btn-primary" href="#">Get Started</a>
          <a className="btn btn-outline" href="#">Our Work</a>
        </div>

        {/* SERVICES */}
        <div className="section-wrapper" style={{ marginTop: 60 }}>
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">Full stack web, cloud, AI and more</p>

          <div className="cards">
            <div className="card">
              <div className="icon">💻</div>
              <h3>Web Development</h3>
              <p>React, Django, Node.js — scalable & maintainable apps.</p>
            </div>

            <div className="card">
              <div className="icon">☁️</div>
              <h3>Cloud & DevOps</h3>
              <p>CI/CD, Kubernetes, AWS/GCP architecture.</p>
            </div>

            <div className="card">
              <div className="icon">🤖</div>
              <h3>AI & Data</h3>
              <p>Data pipelines, ML models, analytics.</p>
            </div>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="section-wrapper" style={{ marginTop: 70 }}>
          <h2 className="section-title">Why Choose A2 Technology?</h2>
          <div className="why-grid">
            <div className="why-box">⚡ Fast Delivery</div>
            <div className="why-box">🛡️ Secure & Reliable</div>
            <div className="why-box">📈 Growth Focused</div>
            <div className="why-box">🤝 Dedicated Support</div>
          </div>
        </div>

        {/* CASE STUDIES */}
        <div className="section-wrapper" style={{ marginTop: 80 }}>
          <h2 className="section-title">Case Studies</h2>
          <p className="section-subtitle">Real results from real businesses</p>
          <div className="cards">
            <div className="card">
              <h3>E-Commerce Scale Up</h3>
              <p>+180% sales growth with optimized UX and performance.</p>
              <a href="#" className="small-link">Read More →</a>
            </div>

            <div className="card">
              <h3>FinTech Automation</h3>
              <p>Reduced manual operations by 70% using cloud automation.</p>
              <a href="#" className="small-link">Read More →</a>
            </div>

            <div className="card">
              <h3>Tele-Health Platform</h3>
              <p>Secure video consultations improving patient engagement.</p>
              <a href="#" className="small-link">Read More →</a>
            </div>
          </div>
        </div>

        {/* CLIENT LOGOS */}
        <div className="section-wrapper center" style={{ marginTop: 80 }}>
          <h2 className="section-title">Trusted by Growing Businesses</h2>
          <div className="client-logos">
            <span>Logo1</span><span>Logo2</span><span>Logo3</span><span>Logo4</span>
          </div>
        </div>

        {/* TESTIMONIALS */}
        <div className="section-wrapper" style={{ marginTop: 80 }}>
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials">
            <blockquote>
              “Reliable team! They delivered a product that scaled for thousands of users.”
              <footer>— Startup Founder</footer>
            </blockquote>
            <blockquote>
              “Our deployment cycle improved from hours to minutes.”
              <footer>— CTO, Enterprise</footer>
            </blockquote>
          </div>
        </div>

        {/* BLOG PREVIEW */}
        <div className="section-wrapper" style={{ marginTop: 80 }}>
          <h2 className="section-title">Latest Insights</h2>
          <div className="cards">
            <div className="card">
              <h3>Cloud Scaling in 2025</h3>
              <p>How modern DevOps speeds up business innovation.</p>
              <a className="small-link" href="#">Read More →</a>
            </div>
            <div className="card">
              <h3>AI for Business Growth</h3>
              <p>The future is automated workflows & smart analytics.</p>
              <a className="small-link" href="#">Read More →</a>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="section-wrapper center" style={{ marginTop: 100 }}>
          <h2 className="section-title">Ready to Start Your Project?</h2>
          <p className="section-subtitle">
            We’ll help you design, build and launch digital solutions that matter.
          </p>
          <a className="btn btn-primary" href="#">Contact Us →</a>
        </div>

      </div>
    </section>
  )
}
