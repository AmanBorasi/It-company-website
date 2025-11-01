import React from 'react'

export default function Services() {
  return (
    <section className="section-wrapper">
      <div className="container">

        {/* SERVICES HEADER */}
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">What we offer to help you grow</p>

        {/* MAIN SERVICE GRID */}
        <div className="service-grid">
          <div className="service-box">
            <div className="service-icon">🧩</div>
            <h3>Custom Web Apps</h3>
            <p>End-to-end development using modern frameworks.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>

          <div className="service-box">
            <div className="service-icon">☁️</div>
            <h3>Cloud Solutions</h3>
            <p>Deploy, scale and automate apps on AWS / GCP.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>

          <div className="service-box">
            <div className="service-icon">🔒</div>
            <h3>Security & Testing</h3>
            <p>Pen-testing, CI security checks & compliance.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>

          <div className="service-box">
            <div className="service-icon">📊</div>
            <h3>Data & Analytics</h3>
            <p>Data insights with ML models & BI dashboards.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>

          <div className="service-box">
            <div className="service-icon">🎨</div>
            <h3>UI / UX Design</h3>
            <p>Product design that converts users into customers.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>

          <div className="service-box">
            <div className="service-icon">⚙️</div>
            <h3>DevOps & Automation</h3>
            <p>Speed up releases with CI/CD & infrastructure automation.</p>
            <a className="service-link" href="#">Learn more</a>
          </div>
        </div>

        {/* TECHNOLOGIES */}
        <div className="section-wrapper" style={{ marginTop: 60 }}>
          <h3 className="section-title small">Technologies We Use</h3>
          <div className="tech-list">
            <span>React</span>
            <span>Django</span>
            <span>Node.js</span>
            <span>Next.js</span>
            <span>MongoDB</span>
            <span>AWS</span>
            <span>Docker</span>
            <span>Kubernetes</span>
          </div>
        </div>

        {/* WHY CHOOSE US */}
        <div className="section-wrapper" style={{ marginTop: 60 }}>
          <h3 className="section-title small">Why Choose Us?</h3>
          <ul className="why-list">
            <li>✅ On-time delivery with scalable architecture</li>
            <li>✅ Transparent communication & project tracking</li>
            <li>✅ Expert engineers for modern tech</li>
            <li>✅ Dedicated support & maintenance</li>
          </ul>
        </div>

        {/* CTA */}
        <div className="section-wrapper center" style={{ marginTop: 60 }}>
          <h3 className="section-title small">Let’s build something amazing</h3>
          <p className="section-subtitle">We provide tailored software solutions for startups & enterprises.</p>
          <a className="btn btn-primary" href="/contact">Start a Project →</a>
        </div>

      </div>
    </section>
  )
}
