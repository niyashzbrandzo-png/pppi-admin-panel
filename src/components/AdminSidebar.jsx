'use client';

export default function AdminSidebar() {
  return (
    <>
    {/* Sidebar Navigation */}
    <aside className="sidebar" id="sidebar">

      <div className="sidebar-brand">
        <div className="brand-logo">
          <i className="fa-solid fa-layer-group"></i>
        </div>
        <div className="brand-info">
          <span className="brand-name">PPPI ADMIN</span>
          <span className="brand-tag">Portal v1.0</span>
        </div>
      </div>

      <nav className="sidebar-menu">
        <div className="menu-label" data-role="admin">Main Core</div>
        <a href="#" className="nav-item active" data-view="dashboard" data-role="admin">
          <i className="fa-solid fa-chart-pie"></i>
          <span>Dashboard</span>
        </a>
        <a href="#" className="nav-item" data-view="users" data-role="admin">
          <i className="fa-solid fa-users"></i>
          <span>Users Management</span>
          <span className="badge" id="badge-users-count">0</span>
        </a>
        <a href="#" className="nav-item" data-view="posts" data-role="admin">
          <i className="fa-solid fa-images"></i>
          <span>Community Posts</span>
          <span className="badge" id="badge-posts-count">0</span>
        </a>

        <div className="menu-label" data-role="admin">Program Management</div>
        <a href="#" className="nav-item" data-view="events" data-role="admin">
          <i className="fa-solid fa-calendar-check"></i>
          <span>Events & Campaigns</span>
        </a>
        <a href="#" className="nav-item" data-view="plans" data-role="admin">
          <i className="fa-solid fa-award"></i>
          <span>Membership Plans</span>
        </a>
        <a href="#" className="nav-item" data-view="donations" data-role="admin">
          <i className="fa-solid fa-hand-holding-dollar"></i>
          <span>Donations & Revenue</span>
        </a>
        <a href="#" className="nav-item" data-view="livestreams" data-role="admin">
          <i className="fa-solid fa-tower-broadcast"></i>
          <span>Live Streams</span>
          <span className="badge" id="badge-livestreams-count" style={{ background: "#ef4444", color: "white" }}>0</span>
        </a>

        <div className="menu-label">Website Portal</div>
        <a href="#" className="nav-item" data-view="newsletter" data-role="admin">
          <i className="fa-solid fa-newspaper"></i>
          <span>News Letter</span>
          <span className="badge" id="badge-newsletter-count" style={{ background: "#0284c7", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="publicity" data-role="admin">
          <i className="fa-solid fa-photo-film"></i>
          <span>Publicities &amp; Posters</span>
          <span className="badge" id="badge-publicity-count" style={{ background: "#059669", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="complaints">
          <i className="fa-solid fa-shield-halved" style={{ color: "#ef4444" }}></i>
          <span>Public Complaints</span>
          <span className="badge" id="badge-complaints-count" style={{ background: "#dc2626", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="employment" id="nav-employment">
          <i className="fa-solid fa-briefcase" style={{ color: "#0284c7" }}></i>
          <span>Employment &amp; Jobs</span>
          <span className="badge" id="badge-employment-count" style={{ background: "#0284c7", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="agriculture" id="nav-agriculture" data-role="admin">
          <i className="fa-solid fa-seedling" style={{ color: "#16a34a" }}></i>
          <span>Agriculture &amp; Farmers</span>
          <span className="badge" id="badge-agriculture-count" style={{ background: "#16a34a", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="law" id="nav-law" data-role="admin">
          <i className="fa-solid fa-scale-balanced" style={{ color: "#d97706" }}></i>
          <span>Law &amp; Judiciary</span>
          <span className="badge" id="badge-law-count" style={{ background: "#d97706", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="marriages" id="nav-marriages" data-role="admin">
          <i className="fa-solid fa-heart" style={{ color: "#ec4899" }}></i>
          <span>Marriages Support</span>
          <span className="badge" id="badge-marriages-count" style={{ background: "#ec4899", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="emergencies" id="nav-emergencies" data-role="admin">
          <i className="fa-solid fa-triangle-exclamation" style={{ color: "#ef4444" }}></i>
          <span>SOS Emergencies</span>
          <span className="badge" id="badge-emergencies-count" style={{ background: "#dc2626", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="elections" id="nav-elections" data-role="admin">
          <i className="fa-solid fa-check-to-slot" style={{ color: "#2563eb" }}></i>
          <span>Elections &amp; Candidates</span>
          <span className="badge" id="badge-elections-count" style={{ background: "#2563eb", color: "white" }}>224</span>
        </a>
        <a href="#" className="nav-item" data-view="manifesto" data-role="admin">
          <i className="fa-solid fa-book-open"></i>
          <span>Party Manifesto Topics</span>
          <span className="badge" id="badge-manifesto-count" style={{ background: "#8b5cf6", color: "white" }}>0</span>
        </a>

        <div className="menu-label">System</div>
        <a href="#" className="nav-item" data-view="activity">
          <i className="fa-solid fa-clock-rotate-left"></i>
          <span>Platform Activity Log</span>
        </a>
        <a href="#" className="nav-item" data-view="notifications">
          <i className="fa-solid fa-bell"></i>
          <span>Notifications & Alerts</span>
          <span className="badge" id="badge-notif-count">0</span>
        </a>
        <a href="#" className="nav-item" data-view="settings" data-role="admin">
          <i className="fa-solid fa-sliders"></i>
          <span>System Settings</span>
        </a>

        {/* SELLER MARKETPLACE PORTAL (For Sellers & Super Admin) */}
        <div className="menu-label" id="menu-label-marketplace">Seller Marketplace</div>
        <a href="#" className="nav-item" data-view="seller-dashboard" id="nav-seller-dashboard">
          <i className="fa-solid fa-store" style={{ color: "#16a34a" }}></i>
          <span>Seller Dashboard</span>
        </a>
        <a href="#" className="nav-item" data-view="seller-products" id="nav-seller-products">
          <i className="fa-solid fa-boxes-stacked" style={{ color: "#0284c7" }}></i>
          <span>My Products &amp; Stock</span>
          <span className="badge" id="badge-seller-products-count" style={{ background: "#0284c7", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="seller-orders" id="nav-seller-orders">
          <i className="fa-solid fa-truck-fast" style={{ color: "#ea580c" }}></i>
          <span>Orders &amp; Courier</span>
          <span className="badge" id="badge-seller-orders-count" style={{ background: "#ea580c", color: "white" }}>0</span>
        </a>
        <a href="#" className="nav-item" data-view="seller-payouts" id="nav-seller-payouts">
          <i className="fa-solid fa-sack-dollar" style={{ color: "#10b981" }}></i>
          <span>Earnings &amp; Payouts</span>
        </a>
      </nav>

      <div className="sidebar-footer">
        <div className="server-status">
          <span className="status-indicator online" id="server-status-dot"></span>
          <div className="status-text">
            <span className="status-title">Backend Status</span>
            <span className="status-desc" id="server-status-text">Node API Active (5000)</span>
          </div>
        </div>
      </div>
    </aside>
    <div id="sidebar-overlay" className="sidebar-overlay"></div>
    </>
  );
}
