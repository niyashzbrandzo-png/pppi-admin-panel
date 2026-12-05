'use client';

export default function AdminHeaderAndBanner() {
  return (
    <>
      {/* Top Navbar */}
      <header className="top-navbar">
        <div className="navbar-left">
          <button id="toggle-sidebar-btn" className="icon-btn">
            <i className="fa-solid fa-bars"></i>
          </button>
          <div className="search-bar">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="global-search-input" placeholder="Global search users, posts, plans..." />
          </div>
        </div>

        <div className="navbar-right">
          <button id="theme-toggle-btn" className="icon-btn" title="Toggle Light/Dark Theme">
            <i className="fa-solid fa-moon"></i>
          </button>
          <div className="notification-dropdown">
            <button className="icon-btn" id="notif-btn">
              <i className="fa-solid fa-bell"></i>
              <span className="notif-badge">3</span>
            </button>
          </div>
          <div className="admin-profile">
            <div className="profile-avatar">
              <i className="fa-solid fa-user-shield"></i>
            </div>
            <div className="profile-details">
              <span className="profile-name">Super Admin</span>
              <span className="profile-role">Administrator</span>
            </div>
          </div>
          <button id="btn-admin-logout" className="icon-btn" title="Logout Administrator" style={{ color: "var(--accent-rose)" }}>
            <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>

      </header>
      {/* LIVE EMERGENCY SOS ALERT TICKER BANNER */}
      <div id="emergency-live-banner" style={{ display: "none", background: "linear-gradient(90deg, #991b1b, #dc2626)", color: "white", padding: "10px 20px", alignItems: "center", justifyContent: "space-between", borderBottom: "2px solid #f87171", boxShadow: "0 4px 12px rgba(220, 38, 38, 0.25)", zIndex: "999" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", background: "#ffffff", boxShadow: "0 0 0 4px rgba(255,255,255,0.4)" }}></span>
          <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: "18px", color: "#fee2e2" }}></i>
          <div>
            <strong id="emergency-banner-title" style={{ color: "#ffffff", fontSize: "13.5px", textTransform: "uppercase" }}>CRITICAL SOS EMERGENCY INCOMING!</strong>
            <span id="emergency-banner-details" style={{ color: "#fecaca", fontSize: "13px", marginLeft: "6px" }}>New emergency distress call logged.</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <button type="button" className="btn btn-sm" id="btn-banner-view-sos" style={{ background: "#ffffff", color: "#991b1b", fontWeight: "800", border: "none", padding: "6px 14px", borderRadius: "6px", cursor: "pointer" }}>
            <i className="fa-solid fa-bolt" style={{ color: "#dc2626", marginRight: "4px" }}></i> Inspect &amp; Draft Petition
          </button>
          <button type="button" className="btn btn-sm" id="btn-toggle-siren" title="Toggle Emergency Siren Audio" style={{ background: "rgba(255,255,255,0.2)", color: "white", border: "1px solid rgba(255,255,255,0.4)", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
            <i className="fa-solid fa-volume-high" id="siren-sound-icon"></i>
          </button>
          <button type="button" id="btn-dismiss-emergency-banner" title="Dismiss Banner" style={{ background: "transparent", border: "none", color: "#fee2e2", fontSize: "18px", cursor: "pointer", padding: "4px 8px" }}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>
    </>
  );
}
