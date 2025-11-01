import React from 'react'

export default function Signup() {
  return (
    <section className="section-wrapper center">
      <div className="auth-box">

        {/* HEADER */}
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-sub">Join us — it's free to start</p>

        {/* SIGNUP FORM */}
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Full Name" required />
          <input placeholder="Email" type="email" required />
          <input placeholder="Phone (optional)" type="tel" />
          <input placeholder="Password" type="password" required />
          <input placeholder="Confirm Password" type="password" required />

          <button className="btn btn-primary auth-btn">Sign Up</button>

          <p className="policy-text">
            By signing up, you agree to our <a href="/terms">Terms</a> & <a href="/privacy">Privacy Policy</a>.
          </p>
        </form>

        {/* SOCIAL SIGNUP */}
        <div className="social-login">
          <p>Or continue with</p>
          <div className="social-buttons">
            <button className="btn-social">Google</button>
            <button className="btn-social">GitHub</button>
          </div>
        </div>

        {/* LOGIN OPTION */}
        <div className="auth-links">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>

      {/* BENEFITS SECTION */}
      <div className="auth-benefits">
        <h3>Why Join A2 Technology?</h3>
        <ul>
          <li>🚀 Manage your projects in one dashboard</li>
          <li>🔔 Get project progress notifications</li>
          <li>📩 Direct support & faster communication</li>
          <li>💡 Access exclusive upcoming features</li>
        </ul>
      </div>

    </section>
  )
}
