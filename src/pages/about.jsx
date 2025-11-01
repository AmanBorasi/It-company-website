import React from 'react'

export default function About() {
  return (
    <section className="about-hero section-wrapper">

      {/* HERO */}
      <div className="container center">
        <h1 className="page-title">About A2 Technology</h1>
        <p className="page-subtitle">
          We merge engineering excellence with thoughtful design to build products people love.
        </p>
      </div>

      {/* MISSION / VISION */}
      <div className="container mission-vision" style={{ marginTop: 40 }}>
        <div className="mv-box">
          <h3 className="mv-title">Our Mission</h3>
          <p>Empowering businesses through smart, scalable and modern digital solutions.</p>
        </div>
        <div className="mv-box">
          <h3 className="mv-title">Our Vision</h3>
          <p>To become a global leader in innovative technology & digital transformation.</p>
        </div>
      </div>


      {/* WHO WE ARE */}
      <div className="container who-we-are" style={{ marginTop: 80 }}>
        <h2 className="section-title">Who We Are</h2>
        <p className="section-sub">
          We are a team of creative engineers, designers & cloud experts — building products 
          that solve real problems and scale with your business needs.
        </p>
      </div>


      {/* VALUES */}
      <div className="container values" style={{ marginTop: 60 }}>
        <h2 className="section-title">Our Core Values</h2>
        <div className="value-grid">
          <div className="value-box">🚀 Innovation First</div>
          <div className="value-box">🤝 Client Focused</div>
          <div className="value-box">🔐 Security & Trust</div>
          <div className="value-box">📈 Quality Matters</div>
        </div>
      </div>


      {/* STATS */}
      <div className="container stats" style={{ marginTop: 80 }}>
        <div className="stat-item">
          <h3>50+ Projects</h3>
          <p>Shipped successfully around the world</p>
        </div>
        <div className="stat-item">
          <h3>20+ Happy Clients</h3>
          <p>Long-term business partnerships</p>
        </div>
        <div className="stat-item">
          <h3>5+ Years</h3>
          <p>Industry experience in web & cloud</p>
        </div>
      </div>


      {/* TECHNOLOGIES */}
      <div className="container tech-stack" style={{ marginTop: 80 }}>
        <h2 className="section-title">Technologies We Work With</h2>
        <div className="tech-list">
          <span>React</span>
          <span>Django</span>
          <span>Node.js</span>
          <span>Python</span>
          <span>AWS</span>
          <span>GCP</span>
          <span>MongoDB</span>
          <span>Docker</span>
        </div>
      </div>


      {/* CTA */}
      <div className="container center" style={{ marginTop: 100 }}>
        <h2 className="section-title">Want To Work With Us?</h2>
        <p className="section-sub">
          Let’s build the future of digital innovation together.
        </p>
        <a href="/contact" className="btn btn-primary">Contact Us →</a>
      </div>

    </section>
  )
}
