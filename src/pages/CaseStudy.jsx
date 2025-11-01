import React from 'react'

export default function CaseStudy() {
  return (
    <section className="section-wrapper case-study-page">

      <div className="container center">
        <h2 className="section-title">Case Studies</h2>
        <p className="section-subtitle">
          Real business results from our digital expertise
        </p>
      </div>

      {/* TOP CASE GRID */}
      <div className="container case-grid" style={{ marginTop: 50 }}>
        <div className="case-card">
          <h3>Project Atlas</h3>
          <p className="case-desc">Realtime analytics platform for logistics with automated route optimization.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>

        <div className="case-card">
          <h3>Nova CRM</h3>
          <p className="case-desc">CRM migration & workflow automation for a SaaS platform, boosting efficiency.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>

        <div className="case-card">
          <h3>Medico TeleHealth</h3>
          <p className="case-desc">Secure patient-doctor video platform improving healthcare accessibility.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>
      </div>

      {/* SCROLL SECTION */}
      <div className="container case-grid" style={{ marginTop: 70 }}>
        <div className="case-card">
          <h3>E-Commerce Growth</h3>
          <p className="case-desc">+180% sales with high-speed performance & conversion focused UI.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>

        <div className="case-card">
          <h3>Cloud DevOps</h3>
          <p className="case-desc">Automated deployments: Hours → Minutes. 70% downtime reduced.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>

        <div className="case-card">
          <h3>FinAI Intelligence</h3>
          <p className="case-desc">ML-driven risk prediction helping FinTech reduce fraud loss.</p>
          <a className="small-link" href="#">View Details →</a>
        </div>
      </div>

      {/* CTA */}
      <div className="container center" style={{ marginTop: 100 }}>
        <h2 className="section-title">Want Similar Success?</h2>
        <p className="section-subtitle">Let’s build high-impact solutions for your business.</p>
        <a href="/contact" className="btn btn-primary">Start Your Project →</a>
      </div>

    </section>
  )
}
