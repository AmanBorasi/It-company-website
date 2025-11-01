import React from 'react'

export default function Technology() {
  return (
    <section className="section-wrapper">
      <div className="container">
        {/* HEADER */}
        <h2 className="section-title">Technologies We Use</h2>
        <p className="section-subtitle">Modern, reliable & scalable stack for every project</p>

        {/* FRONTEND */}
        <div className="section-wrapper small-top">
          <h3 className="tech-heading">Frontend</h3>
          <div className="tech-grid">
            <div className="tech-card"><div className="tech-icon">⚛️</div><h3>React</h3><p>Component-based UI</p></div>
            <div className="tech-card"><div className="tech-icon">🟨</div><h3>Next.js</h3><p>SSR + SEO optimized apps</p></div>
            <div className="tech-card"><div className="tech-icon">🎨</div><h3>Tailwind CSS</h3><p>Fast UI styling</p></div>
          </div>
        </div>

        {/* BACKEND */}
        <div className="section-wrapper small-top">
          <h3 className="tech-heading">Backend</h3>
          <div className="tech-grid">
            <div className="tech-card"><div className="tech-icon">🐍</div><h3>Django</h3><p>APIs & Admin engine</p></div>
            <div className="tech-card"><div className="tech-icon">🟩</div><h3>Node.js</h3><p>Scalable microservices</p></div>
            <div className="tech-card"><div className="tech-icon">🔧</div><h3>REST / GraphQL</h3><p>Modern data exchange</p></div>
          </div>
        </div>

        {/* CLOUD + DEVOPS */}
        <div className="section-wrapper small-top">
          <h3 className="tech-heading">Cloud & DevOps</h3>
          <div className="tech-grid">
            <div className="tech-card"><div className="tech-icon">☁️</div><h3>AWS / GCP</h3><p>Cloud infra + serverless</p></div>
            <div className="tech-card"><div className="tech-icon">🐳</div><h3>Docker</h3><p>App containerization</p></div>
            <div className="tech-card"><div className="tech-icon">⚙️</div><h3>CI / CD</h3><p>Automated deployment workflows</p></div>
          </div>
        </div>

        {/* DATABASES */}
        <div className="section-wrapper small-top">
          <h3 className="tech-heading">Databases</h3>
          <div className="tech-grid">
            <div className="tech-card"><div className="tech-icon">🍃</div><h3>MongoDB</h3><p>NoSQL for scale</p></div>
            <div className="tech-card"><div className="tech-icon">🐘</div><h3>PostgreSQL</h3><p>Relational with power</p></div>
            <div className="tech-card"><div className="tech-icon">💾</div><h3>Redis</h3><p>Cache & performance</p></div>
          </div>
        </div>

        {/* CTA */}
        <div className="section-wrapper center" style={{ marginTop: 70 }}>
          <h3 className="section-title small">Want to use modern tech in your product?</h3>
          <p className="section-subtitle">Let’s discuss the right stack for your business.</p>
          <a className="btn btn-primary" href="/contact">Get a Free Audit →</a>
        </div>

      </div>
    </section>
  )
}
