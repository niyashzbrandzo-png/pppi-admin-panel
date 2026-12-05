'use client';

export default function AdminLoadersAndLogin() {
  return (
    <>
  {/* Top Progress Bar Loader */}
  <div id="top-loader-bar" className="top-loader-bar"></div>

  {/* Global Screen Loader Overlay */}
  <div id="screen-loader-overlay" className="screen-loader-overlay">
    <div className="screen-loader-spinner"></div>
    <div id="screen-loader-text" className="screen-loader-text">Loading Admin Portal...</div>
  </div>

  {/* DEDICATED FULL-SCREEN ADMIN LOGIN PAGE */}
  <div id="admin-login-screen" className="login-page-wrapper">

    <div className="login-card-glass">
      <div className="login-header">
        <div className="brand-logo-large">
          <i className="fa-solid fa-user-shield"></i>
        </div>
        <h1 className="login-title">PPPI ADMIN PORTAL</h1>
        <p className="login-subtitle">Exclusive Management Sign-In</p>
      </div>

      <form id="form-admin-login" className="login-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label className="form-label">Mobile Number *</label>
          <div className="input-with-icon">
            <i className="fa-solid fa-phone"></i>
            <input type="text" id="admin-login-phone" placeholder="Enter 10-digit mobile number" required />
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password *</label>
          <div className="input-with-icon">
            <i className="fa-solid fa-lock"></i>
            <input type="password" id="admin-login-password" placeholder="Enter admin password" required />
          </div>
        </div>

        <div className="login-options-row">
          <label className="checkbox-container">
            <input type="checkbox" id="admin-remember-me" />
            <span className="checkbox-label">Stay Logged In (Keep active session on this device)</span>
          </label>
        </div>

        <div id="admin-login-error" className="login-error-msg" style={{ display: "none" }}></div>

        <button type="button" id="btn-admin-login-submit" className="btn btn-primary btn-block btn-login-submit">
          <i className="fa-solid fa-right-to-bracket"></i> Login to Admin Portal
        </button>
      </form>

      <div className="login-footer">
        <span><i className="fa-solid fa-shield-halved"></i> Secure 256-bit Encrypted Portal</span>
      </div>
    </div>
  </div>
    </>
  );
}
