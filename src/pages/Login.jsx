import React from 'react'

export default function Login() {
  return (
    <section className="section-wrapper center">
      <div className="auth-box">
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-sub">Login to your account</p>

        {/* LOGIN FORM */}
        <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
          <input placeholder="Email" type="email" required />
          <input placeholder="Password" type="password" required />

          <button className="btn btn-primary auth-btn">Login</button>
          <div className="auth-links">
            <a href="/forgot-password" className="forgot-link">Forgot Password?</a>
          </div>
        </form>

        {/* SOCIAL LOGINS */}
        <div className="social-login">
          <p>Or continue with</p>
          <div className="social-buttons">
            <button className="btn-social">Google</button>
            <button className="btn-social">GitHub</button>
          </div>
        </div>

        {/* SIGNUP OPTION */}
        <div className="auth-links">
          Don't have an account? <a href="/signup">Sign up</a>
        </div>
      </div>

      {/* WHY LOGIN? */}
      <div className="auth-benefits">
        <h3>Why Join A2 Technology?</h3>
        <ul>
          <li>✅ Access exclusive dashboard</li>
          <li>✅ Track projects & support tickets</li>
          <li>✅ Faster communication with our team</li>
        </ul>
      </div>
    </section>
  )
}
