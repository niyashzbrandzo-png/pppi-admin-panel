'use client';

export default function AdminViews() {
  return (
    <>
      {/* View Content Container */}
      <div className="content-container">
        {/* 1. DASHBOARD VIEW */}
        <section id="view-dashboard" className="content-view active">
          <div className="view-header">
            <div>
              <h1 className="view-title">Dashboard Overview</h1>
              <p className="view-subtitle">Real-time statistics and analytics for the PPPI ecosystem.</p>
            </div>
            <button className="btn btn-primary" id="btn-refresh-dashboard">
              <i className="fa-solid fa-rotate"></i> Refresh Data
            </button>
          </div>

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon icon-primary">
                <i className="fa-solid fa-users"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Registered Users</span>
                <span className="stat-value" id="stat-total-users">--</span>
                <span className="stat-trend trend-up"><i className="fa-solid fa-arrow-trend-up"></i> +12% this month</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon icon-purple">
                <i className="fa-solid fa-images"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Community Posts</span>
                <span className="stat-value" id="stat-total-posts">--</span>
                <span className="stat-trend trend-up"><i className="fa-solid fa-arrow-trend-up"></i> Active Feed</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon icon-gold">
                <i className="fa-solid fa-award"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Active Membership Plans</span>
                <span className="stat-value" id="stat-total-plans">--</span>
                <span className="stat-trend"><i className="fa-solid fa-circle-check"></i> Standard Tiers</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon icon-emerald">
                <i className="fa-solid fa-indian-rupee-sign"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Revenue & Donations</span>
                <span className="stat-value" id="stat-total-revenue">₹4,85,000</span>
                <span className="stat-trend trend-up"><i className="fa-solid fa-arrow-trend-up"></i> +18% growth</span>
              </div>
            </div>
          </div>

          {/* Analytics Charts Section */}
          <div className="charts-row">
            <div className="chart-card">
              <div className="card-header">
                <h3>User Registrations & Post Activity</h3>
                <div className="card-actions">
                  <span className="pill-tag">2026 Trend</span>
                </div>
              </div>
              <div className="chart-wrapper">
                <canvas id="userGrowthChart"></canvas>
              </div>
            </div>

            <div className="chart-card small-chart">
              <div className="card-header">
                <h3>Membership Distribution</h3>
              </div>
              <div className="chart-wrapper">
                <canvas id="membershipPieChart"></canvas>
              </div>
            </div>
          </div>

          {/* Recent Activity & Quick Shortcuts */}
          <div className="dashboard-bottom-grid">
            <div className="activity-card">
              <div className="card-header">
                <h3>Recent Platform Activity</h3>
                <button className="btn btn-sm btn-outline" id="btn-view-all-activity">View All</button>
              </div>
              <div className="activity-list" id="dashboard-activity-list">
                {/* Dynamic activity items */}
              </div>
            </div>

            <div className="quick-actions-card">
              <div className="card-header">
                <h3>Quick Admin Actions</h3>
              </div>
              <div className="quick-actions-grid">
                <button className="action-tile" id="tile-create-event">
                  <i className="fa-solid fa-calendar-plus icon-purple"></i>
                  <span>Create Event</span>
                </button>
                <button className="action-tile" id="tile-add-plan">
                  <i className="fa-solid fa-plus-circle icon-gold"></i>
                  <span>Add Plan</span>
                </button>
                <button className="action-tile" id="tile-manage-users">
                  <i className="fa-solid fa-user-gear icon-primary"></i>
                  <span>Manage Users</span>
                </button>
                <button className="action-tile" id="tile-view-posts">
                  <i className="fa-solid fa-shield-halved icon-emerald"></i>
                  <span>Moderate Posts</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. USERS MANAGEMENT VIEW */}
        <section id="view-users" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Users Directory</h1>
              <p className="view-subtitle">Manage member profiles, accounts, verification, and roles.</p>
            </div>
            <div className="header-actions">
              <button className="btn btn-outline" id="btn-export-users">
                <i className="fa-solid fa-file-export"></i> Export CSV
              </button>
            </div>
          </div>

          {/* Controls & Filters */}
          <div className="table-controls">
            <div className="filter-group">
              <div className="input-with-icon">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="user-search-input" placeholder="Search by name, email, phone..." />
              </div>
              <select id="user-role-filter" className="form-select">
                <option value="ALL">All Roles</option>
                <option value="USER">User</option>
                <option value="ADMIN">Admin</option>
              </select>
              <select id="user-status-filter" className="form-select">
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>

          {/* Users Data Table */}
          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table" id="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>User Profile</th>
                    <th>Email & Contact</th>
                    <th>Role</th>
                    <th>Membership Status</th>
                    <th>Account Status</th>
                    <th>Created Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="users-table-body">
                  {/* Populated dynamically */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. COMMUNITY POSTS VIEW */}
        <section id="view-posts" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Community Posts & Content Moderation</h1>
              <p className="view-subtitle">Inspect user posts, images, comments, and engagement analytics.</p>
            </div>
          </div>

          <div className="table-controls">
            <div className="filter-group">
              <div className="input-with-icon">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="post-search-input" placeholder="Search post descriptions or author..." />
              </div>
            </div>
          </div>

          {/* Posts Grid */}
          <div className="posts-grid" id="posts-grid-container">
            {/* Dynamically populated */}
          </div>
        </section>

        {/* 4. EVENTS & CAMPAIGNS VIEW */}
        <section id="view-events" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Events & Campaign Management</h1>
              <p className="view-subtitle">Organize, schedule, and publish events for PPPI members.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-event-modal">
              <i className="fa-solid fa-plus"></i> Create New Event
            </button>
          </div>

          {/* Events List Grid */}
          <div className="events-grid" id="events-grid-container">
            {/* Dynamically populated */}
          </div>
        </section>

        {/* 5. MEMBERSHIP PLANS VIEW */}
        <section id="view-plans" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Membership Plans Tiers</h1>
              <p className="view-subtitle">Configure membership tiers, pricing, and associated benefits.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-plan-modal">
              <i className="fa-solid fa-plus"></i> Add New Plan
            </button>
          </div>

          <div className="plans-grid" id="plans-grid-container">
            {/* Dynamically populated */}
          </div>
        </section>

        {/* 6. DONATIONS & FUNDS MANAGEMENT VIEW */}
        <section id="view-donations" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-hand-holding-dollar"
                  style={{ color: "var(--accent-emerald)" }}></i> Funds & Donations Management</h1>
              <p className="view-subtitle">Manage party donation funds, track goal progress, and review live donor
                transaction logs.</p>
            </div>
            <div className="header-actions">
              <button className="btn btn-primary" id="btn-open-create-fund-modal">
                <i className="fa-solid fa-plus"></i> Create New Fund
              </button>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="livestreams-stats-grid" style={{ marginBottom: "24px" }}>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Total Donations Raised</span>
                <div className="stat-icon" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}><i
                    className="fa-solid fa-indian-rupee-sign"></i></div>
              </div>
              <div className="stat-value" id="stat-total-donations-raised">₹0</div>
              <div className="stat-footer">Cumulative contributions</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Active Funds</span>
                <div className="stat-icon" style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1" }}><i
                    className="fa-solid fa-vault"></i></div>
              </div>
              <div className="stat-value" id="stat-active-funds-count">0</div>
              <div className="stat-footer">Published donation categories</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Total Donors</span>
                <div className="stat-icon" style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b" }}><i
                    className="fa-solid fa-heart"></i></div>
              </div>
              <div className="stat-value" id="stat-total-donors-count">0</div>
              <div className="stat-footer">Verified donor transactions</div>
            </div>
          </div>

          {/* Active Party Funds Grid */}
          <h3
            style={{ fontSize: "16px", fontWeight: "700", marginBottom: "14px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
            <i className="fa-solid fa-folder-open" style={{ color: "var(--accent-indigo)" }}></i> Party Donation Funds & Goals
          </h3>
          <div id="funds-cards-grid" className="plans-grid" style={{ marginBottom: "30px" }}>
            {/* Dynamically populated funds cards */}
          </div>

          {/* Live Donor Transactions Table */}
          <h3
            style={{ fontSize: "16px", fontWeight: "700", marginBottom: "12px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
            <i className="fa-solid fa-list-check"></i> Live Donor Transaction Audit Log
          </h3>
          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table" id="donations-table">
                <thead>
                  <tr>
                    <th>Donation ID</th>
                    <th>Donor Name</th>
                    <th>Contact (Phone/Email)</th>
                    <th>Fund Purpose</th>
                    <th>Amount (₹)</th>
                    <th>Razorpay Order / Pay ID</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody id="donations-table-body">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8. NOTIFICATIONS & ALERTS VIEW */}
        <section id="view-notifications" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Notifications & System Announcements</h1>
              <p className="view-subtitle">Send push announcements and system alerts to PPPI members.</p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn btn-outline" id="btn-mark-all-notif-read">
                <i className="fa-solid fa-check-double"></i> Mark All Read
              </button>
              <button className="btn btn-primary" id="btn-open-create-notif-modal">
                <i className="fa-solid fa-paper-plane"></i> Send New Announcement
              </button>
            </div>
          </div>

          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table" id="notifications-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Announcement Title</th>
                    <th>Message Body</th>
                    <th>Target / Recipient</th>
                    <th>Status</th>
                    <th>Sent Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="notifications-table-body">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* LIVE STREAMS VIEW */}
        <section id="view-livestreams" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-tower-broadcast" style={{ color: "#ef4444" }}></i> Live Streams
                &amp; Admin Broadcast Studio</h1>
              <p className="view-subtitle">Go live directly from the Admin Panel with camera, microphone &amp; screen sharing for Website and Mobile viewers.</p>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
              <button className="btn btn-outline" id="btn-refresh-livestreams">
                <i className="fa-solid fa-rotate"></i> Refresh
              </button>
              <button className="btn admin-go-live-btn" id="btn-admin-go-live" type="button">
                <span className="live-pulse-dot"></span>
                <i className="fa-solid fa-video"></i> Go Live
              </button>
            </div>
          </div>

          {/* ADMIN GO LIVE STUDIO PANEL */}
          <div id="admin-live-studio-panel" style={{ display: "none", marginBottom: "28px" }}>
            {/* Pre-flight Launch Card */}
            <div id="admin-live-setup-card" className="live-studio-card">
              <div className="live-studio-card-header">
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div className="live-studio-icon-badge">
                    <i className="fa-solid fa-broadcast-tower"></i>
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: "17px", fontWeight: "700", color: "var(--text-primary)" }}>Start Official Admin Live Broadcast</h3>
                    <p style={{ margin: "2px 0 0", fontSize: "13px", color: "var(--text-secondary)" }}>Streams live simultaneously to Website (<code>pppiconnect.com</code>) &amp; Mobile App viewers.</p>
                  </div>
                </div>
                <button type="button" className="btn btn-sm btn-outline" id="btn-cancel-admin-live-setup">
                  <i className="fa-solid fa-xmark"></i> Close
                </button>
              </div>

              <div className="live-studio-form-grid">
                <div className="form-group">
                  <label htmlFor="admin-live-title" style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px", color: "var(--text-primary)" }}>
                    Broadcast Title <span style={{ color: "#ef4444" }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="admin-live-title"
                    className="form-control"
                    defaultValue="PPPI Official Live Address"
                    placeholder="Enter live stream title (e.g. Presidential Address / Press Briefing)"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="admin-live-desc" style={{ display: "block", fontSize: "13px", fontWeight: "600", marginBottom: "6px", color: "var(--text-primary)" }}>
                    Description / Agenda (Optional)
                  </label>
                  <input
                    type="text"
                    id="admin-live-desc"
                    className="form-control"
                    placeholder="Brief description shown to viewers before joining..."
                  />
                </div>
              </div>

              <div className="live-studio-device-options">
                <label className="live-studio-check">
                  <input type="checkbox" id="admin-live-cam-toggle" defaultChecked />
                  <span><i className="fa-solid fa-camera"></i> Start with Camera On</span>
                </label>
                <label className="live-studio-check">
                  <input type="checkbox" id="admin-live-mic-toggle" defaultChecked />
                  <span><i className="fa-solid fa-microphone"></i> Start with Microphone On</span>
                </label>
                <span className="live-studio-tip">
                  <i className="fa-solid fa-desktop"></i> Screen Sharing / Screen Present, Camera Switch &amp; Live Chat are built into the live studio controls.
                </span>
              </div>

              <div id="admin-live-screenshare-capability-banner" className="live-studio-capability-note" style={{ display: "none" }}></div>

              <div id="admin-live-app-handoff-status" className="live-studio-handoff-status" style={{ display: "none" }}></div>

              <div id="admin-live-setup-error" style={{ display: "none", marginTop: "12px", padding: "10px 14px", borderRadius: "8px", background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", color: "#fca5a5", fontSize: "13px" }}></div>

              <div className="live-studio-actions-row">
                <button type="button" className="btn admin-app-screenshare-btn" id="btn-start-admin-app-screenshare" style={{ display: "none" }}>
                  <i className="fa-solid fa-mobile-screen-button"></i> Go Live &amp; Screen Present (PPPI App)
                </button>
                <button type="button" className="btn admin-go-live-btn" id="btn-start-admin-live">
                  <i className="fa-solid fa-tower-broadcast"></i> Start Live Broadcast Now
                </button>
              </div>
            </div>

            {/* Active On-Air Studio Stage */}
            <div id="admin-live-active-stage" className="live-studio-stage-wrap" style={{ display: "none" }}>
              <div className="live-studio-topbar">
                <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <span className="on-air-pill">
                    <span className="live-pulse-dot"></span> ON AIR &bull; ADMIN LIVE
                  </span>
                  <strong id="admin-active-live-title" style={{ color: "#ffffff", fontSize: "15px" }}>Live Broadcast</strong>
                  <span className="live-meta-chip">
                    <i className="fa-solid fa-eye"></i> <span id="admin-active-live-viewers">1</span> Viewers
                  </span>
                  <span className="live-meta-chip">
                    Room: <code id="admin-active-live-room">-</code>
                  </span>
                </div>
                <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
                  <button type="button" className="btn btn-sm btn-outline" id="btn-admin-live-fullscreen" style={{ color: "#e2e8f0", borderColor: "rgba(255,255,255,0.2)" }}>
                    <i className="fa-solid fa-expand"></i> Full Screen
                  </button>
                  <button type="button" className="btn btn-sm btn-outline" id="btn-copy-live-watch-link" style={{ color: "#e2e8f0", borderColor: "rgba(255,255,255,0.2)" }}>
                    <i className="fa-solid fa-link"></i> Copy Watch Link
                  </button>
                  <button type="button" className="btn btn-sm" id="btn-admin-end-live-studio" style={{ background: "#dc2626", color: "#ffffff", fontWeight: "700" }}>
                    <i className="fa-solid fa-circle-stop"></i> End Live Broadcast
                  </button>
                </div>
              </div>
              <div id="admin-live-stage-mobile-notice" className="live-studio-stage-notice" style={{ display: "none" }}></div>
              <div id="zego-admin-studio-container" className="zego-admin-studio-container"></div>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="livestreams-stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Active Live Streams</span>
                <div className="stat-icon" style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444" }}><i
                    className="fa-solid fa-circle-dot"></i></div>
              </div>
              <div className="stat-value" id="stat-active-streams">0</div>
              <div className="stat-footer">Currently broadcasting live</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Total Live Viewers</span>
                <div className="stat-icon" style={{ background: "rgba(99,102,241,0.1)", color: "#6366f1" }}><i
                    className="fa-solid fa-eye"></i></div>
              </div>
              <div className="stat-value" id="stat-live-viewers">0</div>
              <div className="stat-footer">Combined active audience</div>
            </div>
            <div className="stat-card">
              <div className="stat-header">
                <span className="stat-title">Total Stream Sessions</span>
                <div className="stat-icon" style={{ background: "rgba(16,185,129,0.1)", color: "#10b981" }}><i
                    className="fa-solid fa-video"></i></div>
              </div>
              <div className="stat-value" id="stat-total-streams">0</div>
              <div className="stat-footer">Recorded stream history</div>
            </div>
          </div>

          {/* Active Live Streams Cards */}
          <h3
            style={{ fontSize: "16px", fontWeight: "700", marginBottom: "14px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
            <i className="fa-solid fa-signal" style={{ color: "#ef4444" }}></i> Active Live Broadcasts
          </h3>
          <div id="active-streams-grid" className="livestreams-grid">
            {/* Populated dynamically */}
          </div>

          {/* All Streams History Table */}
          <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "12px", color: "var(--text-primary)" }}>
            <i className="fa-solid fa-clock-rotate-left"></i> Stream Sessions History
          </h3>
          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Stream Title</th>
                    <th>Host Name</th>
                    <th>Room ID</th>
                    <th>Status</th>
                    <th>Viewers</th>
                    <th>Started At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="livestreams-table-body">
                  {/* Populated dynamically */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 9. PLATFORM ACTIVITY LOG VIEW */}
        <section id="view-activity" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Platform Activity Log</h1>
              <p className="view-subtitle">Audit trail of member registrations, posts, events, and transactions.</p>
            </div>
          </div>

          <div className="table-controls">
            <div className="filter-group">
              <div className="input-with-icon">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input type="text" id="activity-search-input"
                  placeholder="Search activity title, details, or user..." />
              </div>
              <select id="activity-type-filter" className="form-select">
                <option value="ALL">All Event Types</option>
                <option value="USER">User Registrations</option>
                <option value="POST">Community Posts</option>
                <option value="PAYMENT">Payments & Donations</option>
                <option value="EVENT">Campaign Events</option>
              </select>
            </div>
          </div>

          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table" id="activity-table">
                <thead>
                  <tr>
                    <th>Event Type</th>
                    <th>Activity Title</th>
                    <th>Category</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody id="activity-table-body">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* WEBSITE JOIN APPLICATIONS VIEW */}
        <section id="view-join-requests" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-address-card" style={{ color: "#10b981" }}></i> Website Join Applications</h1>
              <p className="view-subtitle">Review membership registration applications submitted through the "Join Now" option on the official website.</p>
            </div>
            <button className="btn btn-outline" id="btn-refresh-join-requests">
              <i className="fa-solid fa-rotate"></i> Refresh Applications
            </button>
          </div>

          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Applicant Name</th>
                    <th>Mobile & Email</th>
                    <th>Selected Tier / Plan</th>
                    <th>State & District</th>
                    <th>Submitted Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="join-requests-table-body">
                  {/* Populated dynamically */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* WEBSITE CONCERNS & ENQUIRIES (OTHERS) VIEW */}
        <section id="view-enquiries" className="content-view">

          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-clipboard-question" style={{ color: "#059669" }}></i> Public Concerns &amp; Enquiries (Others)</h1>
              <p className="view-subtitle">Review, track, and address inquiries regarding the Website, Mobile Apps, Party Affairs, Policy, and general citizen queries.</p>
            </div>
            <button className="btn btn-outline" id="btn-refresh-enquiries">
              <i className="fa-solid fa-rotate"></i> Refresh Enquiries
            </button>
          </div>

          {/* Filter & Search Controls */}
          <div className="card" style={{ marginBottom: "20px" }}>
            <div className="card-body" style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", padding: "14px 18px" }}>
              <div style={{ flex: "2", minWidth: "240px" }}>
                <div className="search-box">
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input type="text" id="enquiry-filter-search" className="form-control" placeholder="Search by citizen name, phone, email, subject, or message content..." />
                </div>
              </div>
              <div style={{ flex: "1", minWidth: "200px" }}>
                <select id="enquiry-filter-category" className="form-select">
                  <option value="ALL">All Concern Categories</option>
                  <option value="Safety">Safety / CSAE Reports</option>
                  <option value="Feedback">Mobile App Feedback</option>
                  <option value="Website">Website &amp; Digital Portal</option>
                  <option value="Mobile">Mobile Apps (Android &amp; iOS)</option>
                  <option value="Party">Party Affairs &amp; Membership</option>
                  <option value="Policy">Policy &amp; Manifesto</option>
                  <option value="General">General Enquiries</option>
                </select>
              </div>
              <div>
                <button type="button" className="btn btn-outline" id="btn-reset-enquiry-filter" style={{ padding: "9px 15px" }}>
                  <i className="fa-solid fa-filter-circle-xmark"></i> Clear Filters
                </button>
              </div>
            </div>
          </div>

          <div className="table-card">
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th style={{ width: "110px" }}>Ref / ID</th>
                    <th style={{ width: "180px" }}>Category &amp; Priority</th>
                    <th>Citizen / Sender</th>
                    <th>Subject / Headline</th>
                    <th>Message &amp; Concern Details</th>
                    <th style={{ width: "140px" }}>Submitted Date</th>
                    <th style={{ width: "90px", textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody id="enquiries-table-body">
                  {/* Populated dynamically */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MANIFESTO CMS VIEW */}
        <section id="view-manifesto" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Party Manifesto Topics</h1>
              <p className="view-subtitle">Manage political charter pillars, policy proposals, and public vision for the website.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-manifesto-modal">
              <i className="fa-solid fa-plus"></i> Add Manifesto Pillar
            </button>
          </div>

          <div className="posts-grid" id="manifesto-grid-container">
            {/* Manifesto Cards Rendered Dynamically */}
          </div>
        </section>

        {/* GALLERY CMS VIEW */}
        <section id="view-gallery" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title">Website Media Gallery</h1>
              <p className="view-subtitle">Manage high-resolution photo highlights, convention rallies, and community drives.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-gallery-modal">
              <i className="fa-solid fa-cloud-arrow-up"></i> Upload Gallery Image
            </button>
          </div>

          <div className="posts-grid" id="gallery-grid-container">
            {/* Gallery Items Rendered Dynamically */}
          </div>
        </section>

        {/* NEWS LETTER CMS VIEW */}
        <section id="view-newsletter" className="content-view">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">Official Newsletters & Founder Press Meets</h1>
                <span className="badge badge-info" style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "20px" }}>
                  <i className="fa-solid fa-newspaper"></i> Central Press Bureau
                </span>
              </div>
              <p className="view-subtitle">Publish official party communiques, press conference transcripts, media releases, and downloadable documents.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-newsletter-modal">
              <i className="fa-solid fa-plus"></i> Add News Letter
            </button>
          </div>

          {/* NEWSLETTER KPI METRICS */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--primary)" }}>
              <div className="kpi-icon" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
                <i className="fa-solid fa-newspaper"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total News Releases</span>
                <h3 className="kpi-value" id="kpi-newsletter-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--primary)" }}>Published Communiques</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16,185,129,0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-microphone-lines"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Press Conferences</span>
                <h3 className="kpi-value" id="kpi-newsletter-press">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)" }}>Media Statements</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2,132,199,0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-file-pdf"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Documents & PDFs</span>
                <h3 className="kpi-value" id="kpi-newsletter-docs">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7" }}>Official Gazettes</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245,158,11,0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-bullhorn"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Policy Bulletins</span>
                <h3 className="kpi-value" id="kpi-newsletter-bulletins">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)" }}>Public Briefings</span>
              </div>
            </div>
          </div>

          {/* SEARCH & CATEGORY FILTER BAR */}
          <div className="filters-bar" style={{ marginBottom: "24px", display: "flex", gap: "16px", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
            <div className="search-input-wrapper" style={{ flex: "1", minWidth: "280px", maxWidth: "600px", position: "relative" }}>
              <i className="fa-solid fa-magnifying-glass search-icon" style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)", fontSize: "14px", pointerEvents: "none" }}></i>
              <input type="text" id="input-search-newsletter" className="search-input" placeholder="Search by title, speech excerpt, founder statement, or keywords..." style={{ width: "100%", padding: "12px 16px 12px 46px", background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: "var(--radius-md)", color: "var(--text-main)", fontSize: "13.5px", outline: "none", transition: "border-color 0.2s, box-shadow 0.2s" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <select id="filter-newsletter-category" className="form-select" style={{ minWidth: "220px", padding: "11px 16px", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                <option value="ALL">All Categories</option>
                <option value="Press Meet">Press Meets &amp; Conferences</option>
                <option value="Official Bulletin">Official Bulletins &amp; Gazettes</option>
                <option value="Special Address">Special Addresses</option>
                <option value="Electoral Vision">Electoral Vision</option>
                <option value="Press Statement">Press Statements</option>
              </select>
            </div>
          </div>

          <div className="posts-grid" id="newsletter-grid-container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "22px" }}>
            {/* Newsletter Cards Rendered Dynamically */}
          </div>
        </section>

        {/* PUBLICITY CMS VIEW */}
        <section id="view-publicity" className="content-view">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title"><i className="fa-solid fa-photo-film" style={{ color: "var(--accent-emerald)" }}></i> Official Publicities, Campaign Posters &amp; Flex Banners</h1>
                <span className="badge badge-success" style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "20px" }}>
                  <i className="fa-solid fa-cloud-arrow-down"></i> High-Res Media Depot
                </span>
              </div>
              <p className="view-subtitle">Upload, manage, and distribute high-res portrait posters, wide flex banners, promotional videos, and party publicity materials.</p>
            </div>
            <button className="btn btn-primary" id="btn-open-create-publicity-modal" style={{ background: "var(--accent-emerald)", borderColor: "var(--accent-emerald)" }}>
              <i className="fa-solid fa-plus"></i> Add Poster / Banner
            </button>
          </div>

          {/* PUBLICITY KPI METRICS */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16,185,129,0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-photo-film"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Publicity Assets</span>
                <h3 className="kpi-value" id="kpi-publicity-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)" }}>Approved Creative Assets</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2,132,199,0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-image"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Campaign Posters</span>
                <h3 className="kpi-value" id="kpi-publicity-posters">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7" }}>Portrait Wall Media</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--secondary)" }}>
              <div className="kpi-icon" style={{ background: "rgba(168,85,247,0.15)", color: "var(--secondary)" }}>
                <i className="fa-solid fa-panorama"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Flex & Stage Banners</span>
                <h3 className="kpi-value" id="kpi-publicity-flex">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--secondary)" }}>Wide Rallies & Hoardings</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245,158,11,0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-video"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Video Clips & Reels</span>
                <h3 className="kpi-value" id="kpi-publicity-videos">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)" }}>Digital & Broadcast</span>
              </div>
            </div>
          </div>

          {/* SEARCH & FILTER TOOLBAR */}
          <div className="filters-bar" style={{ marginBottom: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div className="search-input-wrapper" style={{ flex: "1", minWidth: "260px" }}>
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input type="text" id="input-search-publicity" className="search-input" placeholder="Search posters, banners, slogans, or dimensions..." />
            </div>
            <select id="filter-publicity-category" className="form-select" style={{ width: "auto", minWidth: "170px" }}>
              <option value="ALL">All Categories</option>
              <option value="Campaign Poster">Campaign Poster</option>
              <option value="Flex Banner">Flex Banner</option>
              <option value="Event Flyer">Event Flyer</option>
              <option value="Videos & Reels">Videos & Reels</option>
              <option value="Official Notice">Official Notice</option>
            </select>
            <select id="filter-publicity-format" className="form-select" style={{ width: "auto", minWidth: "140px" }}>
              <option value="ALL">All Formats</option>
              <option value="image">Images</option>
              <option value="video">Videos</option>
              <option value="pdf">Documents/PDF</option>
            </select>
          </div>

          <div className="posts-grid" id="publicity-grid-container" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "22px" }}>
            {/* Publicity Cards Rendered Dynamically */}
          </div>
        </section>

        {/* PUBLIC COMPLAINTS & GRIEVANCE CMS VIEW */}
        <section id="view-complaints" className="content-view">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title"><i className="fa-solid fa-shield-halved" style={{ color: "var(--accent-rose)" }}></i> Confidential Citizen Grievance Cell</h1>
                <span className="badge badge-critical pulse-critical" style={{ fontSize: "11px", padding: "4px 10px", borderRadius: "20px" }}>
                  <i className="fa-solid fa-lock"></i> Restricted Confidential Dossier
                </span>
              </div>
              <p className="view-subtitle">Citizen grievance records with GPS coordinates, selfie photo verification, legal audit logs, and investigation statuses.</p>
            </div>
          </div>

          {/* COMPLAINT METRICS */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-rose)" }}>
              <div className="kpi-icon" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--accent-rose)" }}>
                <i className="fa-solid fa-folder-closed"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Grievances</span>
                <h3 className="kpi-value" id="stat-complaints-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-rose)" }}>Registered Complaints</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-hourglass-half"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Pending Verification</span>
                <h3 className="kpi-value" id="stat-complaints-pending">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)" }}>Under Preliminary Audit</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-scale-balanced"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Legal Action Initiated</span>
                <h3 className="kpi-value" id="stat-complaints-action">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7" }}>FIR / Notice Sent</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-circle-check"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Resolved / Closed</span>
                <h3 className="kpi-value" id="stat-complaints-resolved">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)" }}>Remedy Provided</span>
              </div>
            </div>
          </div>

          {/* SEARCH & FILTER BAR */}
          <div className="filters-bar" style={{ marginBottom: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div className="search-input-wrapper" style={{ flex: "1", minWidth: "240px" }}>
              <i className="fa-solid fa-magnifying-glass search-icon"></i>
              <input type="text" id="input-search-complaints" className="search-input" placeholder="Search by Complaint No, Citizen Name, Phone, or District..." />
            </div>
            <select id="filter-complaints-status" className="form-select" style={{ width: "auto", minWidth: "170px" }}>
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending Verification</option>
              <option value="UNDER_REVIEW">Under Review</option>
              <option value="ACTION_TAKEN">Action Taken</option>
              <option value="RESOLVED">Resolved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {/* COMPLAINTS TABLE CONTAINER */}
          <div className="table-container" id="complaints-table-container">
            {/* Rendered Dynamically */}
          </div>
        </section>

        
        {/* EMPLOYMENT & RECRUITMENT CMS VIEW */}
        <section id="view-employment" className="content-view">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">Employment &amp; Recruitment Portal</h1>
                <span id="employer-mode-badge" className="badge badge-info" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  <i className="fa-solid fa-briefcase"></i> Recruitment Desk
                </span>
              </div>
              <p className="view-subtitle">Post job vacancies, review applications, download candidate resumes, and manage recruitment pipeline.</p>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <button className="btn btn-primary" id="btn-open-create-job-modal">
                <i className="fa-solid fa-plus"></i> Post New Vacancy
              </button>
            </div>
          </div>

          {/* METRICS CARDS */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-briefcase"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Vacancies</span>
                <h3 className="kpi-value" id="stat-jobs-total">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7" }}>Positions Listed</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-circle-check"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Active Openings</span>
                <h3 className="kpi-value" id="stat-jobs-active">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)" }}>Accepting Applications</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--primary)" }}>
              <div className="kpi-icon" style={{ background: "var(--primary-light)", color: "var(--primary)" }}>
                <i className="fa-solid fa-user-group"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Applications Received</span>
                <h3 className="kpi-value" id="stat-jobs-apps">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--primary)" }}>Candidate Submissions</span>
              </div>
            </div>
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-star"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Shortlisted Candidates</span>
                <h3 className="kpi-value" id="stat-jobs-shortlisted">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)" }}>Ready for Interview</span>
              </div>
            </div>
          </div>

          {/* TAB BUTTONS */}
          <div className="tab-pills-nav">
            <button type="button" className="tab-pill active" id="tab-btn-jobs">
              <i className="fa-solid fa-list-check"></i> Job Vacancies (<span id="count-tab-jobs">0</span>)
            </button>
            <button type="button" className="tab-pill" id="tab-btn-applications">
              <i className="fa-solid fa-user-tie"></i> Candidate Applications (<span id="count-tab-apps">0</span>)
            </button>
          </div>

          {/* PANE 1: JOB VACANCIES */}
          <div id="tab-pane-jobs" style={{ display: "block" }}>
            <div className="filters-bar" style={{ marginBottom: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div className="search-input-wrapper" style={{ flex: "1", minWidth: "240px" }}>
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
                <input type="text" id="input-search-jobs" className="search-input" placeholder="Search by Job Title, Company, Department, or Location..." />
              </div>
              <select id="filter-jobs-dept" className="form-select" style={{ width: "auto", minWidth: "170px" }}>
                <option value="ALL">All Departments</option>
                <option value="Engineering">Engineering & Clean Tech</option>
                <option value="Logistics">Logistics & Supply Chain</option>
                <option value="Healthcare">Healthcare & Nursing</option>
                <option value="Accounts">Accounts & Finance</option>
                <option value="General">General</option>
              </select>
              <select id="filter-jobs-status" className="form-select" style={{ width: "auto", minWidth: "140px" }}>
                <option value="ALL">All Status</option>
                <option value="ACTIVE">Active Only</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>

            <div className="table-container" id="jobs-table-container">
              {/* Rendered Dynamically */}
            </div>
          </div>

          {/* PANE 2: CANDIDATE APPLICATIONS */}
          <div id="tab-pane-applications" style={{ display: "none" }}>
            <div className="filters-bar" style={{ marginBottom: "16px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <div className="search-input-wrapper" style={{ flex: "1", minWidth: "240px" }}>
                <i className="fa-solid fa-magnifying-glass search-icon"></i>
                <input type="text" id="input-search-apps" className="search-input" placeholder="Search by Candidate Name, Phone, Email, or Qualification..." />
              </div>
              <select id="filter-apps-job" className="form-select" style={{ width: "auto", minWidth: "200px" }}>
                <option value="ALL">All Job Vacancies</option>
              </select>
              <select id="filter-apps-status" className="form-select" style={{ width: "auto", minWidth: "160px" }}>
                <option value="ALL">All Statuses</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="REVIEWING">Reviewing</option>
                <option value="SHORTLISTED">Shortlisted</option>
                <option value="INTERVIEW_SCHEDULED">Interview Scheduled</option>
                <option value="HIRED">Hired</option>
                <option value="REJECTED">Rejected</option>
              </select>
            </div>

            <div className="table-container" id="applications-table-container">
              {/* Rendered Dynamically */}
            </div>
          </div>
        </section>

        {/* AGRICULTURE & FARMERS CMS VIEW */}
        <section id="view-agriculture" className="content-view" data-role="admin">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">Agriculture &amp; Farmers Q&amp;A Management</h1>
                <span className="badge badge-success" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  <i className="fa-solid fa-seedling"></i> Kisan Manch CMS
                </span>
              </div>
              <p className="view-subtitle">Supervise peer-to-peer agricultural discussions, review photo and video solutions, inspect farmer queries, and remove inappropriate submissions.</p>
            </div>
            <div className="view-actions">
              <button className="btn btn-outline" id="btn-refresh-agriculture" title="Reload Discussions">
                <i className="fa-solid fa-rotate"></i> Refresh
              </button>
            </div>
          </div>

          {/* Agriculture KPI Metrics Cards */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-circle-question"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Questions</span>
                <h3 className="kpi-value" id="stat-agri-questions-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)" }}><i className="fa-solid fa-seedling"></i> Farmer Inquiries</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-comments"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Answers</span>
                <h3 className="kpi-value" id="stat-agri-answers-total">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7" }}><i className="fa-solid fa-user-check"></i> Community Solutions</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-tags"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Active Domains</span>
                <h3 className="kpi-value" id="stat-agri-categories-total">6</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)" }}><i className="fa-solid fa-layer-group"></i> Agriculture Topics</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--secondary)" }}>
              <div className="kpi-icon" style={{ background: "rgba(168, 85, 247, 0.15)", color: "var(--secondary)" }}>
                <i className="fa-solid fa-heart"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Helpful Likes</span>
                <h3 className="kpi-value" id="stat-agri-likes-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--secondary)" }}><i className="fa-solid fa-thumbs-up"></i> Positive Feedback</span>
              </div>
            </div>
          </div>

          {/* Filter & Search Toolbar */}
          <div className="table-card">
            <div className="table-card-header" style={{ flexWrap: "wrap", gap: "14px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center", flex: "1", minWidth: "300px" }}>
                <div className="search-input" style={{ flex: "1" }}>
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input type="text" id="agri-admin-search" placeholder="Search by question, author, or keyword..." />
                </div>
                <select id="agri-admin-filter-category" className="form-select" style={{ width: "auto", minWidth: "180px" }}>
                  <option value="ALL">All Categories</option>
                  <option value="Farming & Crops">Farming &amp; Crops</option>
                  <option value="Land & Soil Health">Land &amp; Soil Health</option>
                  <option value="Trees & Horticulture">Trees &amp; Horticulture</option>
                  <option value="Farmers Welfare & Subsidies">Farmers Welfare &amp; Subsidies</option>
                  <option value="Water & Irrigation">Water &amp; Irrigation</option>
                  <option value="Livestock & Dairy">Livestock &amp; Dairy</option>
                </select>
              </div>
            </div>

            {/* Questions Moderation Feed */}
            <div id="agri-admin-feed-container" style={{ padding: "16px" }}>
              {/* Dynamically populated */}
            </div>
          </div>
        </section>

        {/* LAW AND JUDICIARY PENDING COURT CASES MANAGEMENT VIEW (STRICTLY ADMIN ONLY) */}
        <section id="view-law" className="content-view" data-role="admin">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">Law &amp; Judiciary - Pending Court Cases</h1>
                <span className="badge badge-warning" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  <i className="fa-solid fa-lock" style={{ fontSize: "10px", marginRight: "4px" }}></i> Strictly Confidential
                </span>
                <span className="badge badge-primary" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  Legal Aid Taskforce
                </span>
              </div>
              <p className="view-subtitle">Confidential dossier management for citizens with stalled court cases and repeated "vaidas" seeking senior advocate intervention and legal relief.</p>
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-scale-balanced"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Registered Cases</span>
                <h3 className="kpi-value" id="kpi-law-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)", fontWeight: "600" }}>Court grievances</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-rose)" }}>
              <div className="kpi-icon" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--accent-rose)" }}>
                <i className="fa-solid fa-hourglass-end"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Severe Delays (&gt;25 Vaidas)</span>
                <h3 className="kpi-value" id="kpi-law-stalled">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-rose)", fontWeight: "600" }}>Chronic stalls</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-user-tie"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Advocate Assigned</span>
                <h3 className="kpi-value" id="kpi-law-assigned">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7", fontWeight: "600" }}>Under active counsel</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-handshake"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">In Mediation / Lok Adalat</span>
                <h3 className="kpi-value" id="kpi-law-mediation">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)", fontWeight: "600" }}>Fast-track resolution</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="card" style={{ marginBottom: "20px", padding: "16px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "1", minWidth: "260px", position: "relative" }}>
                <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "12px", top: "12px", color: "#94a3b8" }}></i>
                <input type="text" id="law-filter-search" className="form-control" placeholder="Search by litigant, case ref, court, or case number..." style={{ paddingLeft: "36px" }} />
              </div>
              <div style={{ minWidth: "180px" }}>
                <select id="law-filter-tier" className="form-control">
                  <option value="ALL">All Court Tiers</option>
                  <option value="Supreme Court of India">Supreme Court of India</option>
                  <option value="High Court">High Court</option>
                  <option value="District &amp; Sessions Court">District &amp; Sessions Court</option>
                  <option value="Senior Civil Judge Court">Senior Civil Judge Court</option>
                  <option value="Junior Magistrate (JMFC)">Junior Magistrate (JMFC)</option>
                  <option value="Family Court">Family Court</option>
                  <option value="Revenue Court">Revenue / Tahsildar Court</option>
                </select>
              </div>
              <div style={{ minWidth: "160px" }}>
                <select id="law-filter-status" className="form-control">
                  <option value="ALL">All Statuses</option>
                  <option value="PENDING_REVIEW">Pending Review</option>
                  <option value="ADVOCATE_ASSIGNED">Advocate Assigned</option>
                  <option value="IN_MEDIATION">In Mediation</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Pending Legal Cases Table */}
          <div className="card">
            <div className="table-responsive">
              <table className="data-table" id="table-law-cases">
                <thead>
                  <tr>
                    <th>Ref / Litigant</th>
                    <th>Contact / District</th>
                    <th>Court &amp; Case No</th>
                    <th>Vaidas / Hearings</th>
                    <th>Stage &amp; Status</th>
                    <th>Assigned Advocate</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody id="tbody-law-cases">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MARRIAGES SUPPORT & SOCIAL HARMONY VIEW (STRICTLY ADMIN ONLY) */}
        <section id="view-marriages" className="content-view" data-role="admin">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">Marriages Support &amp; Social Harmony Cell</h1>
                <span className="badge badge-purple" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  <i className="fa-solid fa-lock" style={{ fontSize: "10px", marginRight: "4px" }}></i> Strictly Confidential
                </span>
                <span className="badge badge-primary" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  Special Marriage Act &amp; Social Aid
                </span>
              </div>
              <p className="view-subtitle">Confidential dossier verification for couples struggling to marry due to caste, religion, language, international barriers, or financial hardship.</p>
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid #db2777" }}>
              <div className="kpi-icon" style={{ background: "rgba(219, 39, 119, 0.15)", color: "#db2777" }}>
                <i className="fa-solid fa-heart"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total Applications</span>
                <h3 className="kpi-value" id="kpi-marriages-total">0</h3>
                <span className="kpi-subtext" style={{ color: "#db2777", fontWeight: "600" }}>Couple dossiers</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-amber)" }}>
              <div className="kpi-icon" style={{ background: "rgba(245, 158, 11, 0.15)", color: "var(--accent-amber)" }}>
                <i className="fa-solid fa-user-clock"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Under Verification</span>
                <h3 className="kpi-value" id="kpi-marriages-verification">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-amber)", fontWeight: "600" }}>Initial evaluation</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-rose)" }}>
              <div className="kpi-icon" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--accent-rose)" }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">High Threat / Urgency</span>
                <h3 className="kpi-value" id="kpi-marriages-threats">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-rose)", fontWeight: "600" }}>Police / Legal shelter</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-ring"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Sanctioned / Solemnized</span>
                <h3 className="kpi-value" id="kpi-marriages-solemnized">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)", fontWeight: "600" }}>Protected unions</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="card" style={{ marginBottom: "20px", padding: "16px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "1", minWidth: "260px", position: "relative" }}>
                <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "12px", top: "12px", color: "#94a3b8" }}></i>
                <input type="text" id="marriages-filter-search" className="form-control" placeholder="Search by groom, bride, mobile, ref no, or district..." style={{ paddingLeft: "36px" }} />
              </div>
              <div style={{ minWidth: "200px" }}>
                <select id="marriages-filter-barrier" className="form-control">
                  <option value="ALL">All Barrier Types</option>
                  <option value="Inter-Caste">Inter-Caste Marriage Opposition</option>
                  <option value="Inter-Faith">Inter-Faith / Religious Opposition</option>
                  <option value="Financial Hardship">Financial Hardship / Poverty</option>
                  <option value="Language">Language &amp; Cultural Differences</option>
                  <option value="Parental Opposition">Parental Opposition &amp; Family Threats</option>
                </select>
              </div>
              <div style={{ minWidth: "170px" }}>
                <select id="marriages-filter-status" className="form-control">
                  <option value="ALL">All Statuses</option>
                  <option value="UNDER_VERIFICATION">Under Verification</option>
                  <option value="COUPLE_CONTACTED">Couple Contacted</option>
                  <option value="COUNSELING_SCHEDULED">Counseling Scheduled</option>
                  <option value="FINANCIAL_AID_SANCTIONED">Financial Aid Sanctioned</option>
                  <option value="MARRIAGE_SOLEMNIZED">Marriage Solemnized</option>
                </select>
              </div>
            </div>
          </div>

          {/* Marriage Applications Table */}
          <div className="card">
            <div className="table-responsive">
              <table className="data-table" id="table-marriages-cases">
                <thead>
                  <tr>
                    <th>Ref / Couple</th>
                    <th>Groom &amp; Bride Contacts</th>
                    <th>Barrier &amp; Duration</th>
                    <th>Threat Level</th>
                    <th>Status</th>
                    <th>Assigned Counselor / Officer</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody id="tbody-marriages-cases">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* EMERGENCY SOS & ACTION PETITION CELL VIEW */}
        <section id="view-emergencies" className="content-view" data-role="admin">
          <div className="view-header">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
                <h1 className="view-title">SOS Emergency Command &amp; Citizen Action Cell</h1>
                <span className="badge badge-critical pulse-critical" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  <i className="fa-solid fa-tower-broadcast" style={{ fontSize: "10px", marginRight: "4px" }}></i> 24/7 Live Monitoring
                </span>
                <span className="badge badge-primary" style={{ fontSize: "11.5px", fontWeight: "800", textTransform: "uppercase" }}>
                  Statutory Petitions &amp; Rescue Taskforce
                </span>
              </div>
              <p className="view-subtitle">Confidential real-time monitoring of natural disasters, life threats, violent crimes &amp; urgent statutory petition dispatch to SP and District Magistrate.</p>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="btn btn-primary" id="btn-refresh-emergencies" style={{ background: "var(--accent-rose)", borderColor: "var(--accent-rose)" }}>
                <i className="fa-solid fa-rotate"></i> Refresh SOS Queue
              </button>
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="kpi-grid">
            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-rose)" }}>
              <div className="kpi-icon" style={{ background: "rgba(239, 68, 68, 0.15)", color: "var(--accent-rose)" }}>
                <i className="fa-solid fa-triangle-exclamation"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Total SOS Alerts</span>
                <h3 className="kpi-value" id="kpi-emergency-total">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-rose)", fontWeight: "600" }}>Recorded incidents</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid #ea580c" }}>
              <div className="kpi-icon" style={{ background: "rgba(249, 115, 22, 0.15)", color: "#ea580c" }}>
                <i className="fa-solid fa-bolt"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Active / Critical</span>
                <h3 className="kpi-value" id="kpi-emergency-active">0</h3>
                <span className="kpi-subtext" style={{ color: "#ea580c", fontWeight: "600" }}>Immediate action needed</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid #0284c7" }}>
              <div className="kpi-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-file-contract"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Petitions Dispatched</span>
                <h3 className="kpi-value" id="kpi-emergency-petitions">0</h3>
                <span className="kpi-subtext" style={{ color: "#0284c7", fontWeight: "600" }}>To SP / DC / SDRF</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: "4px solid var(--accent-emerald)" }}>
              <div className="kpi-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "var(--accent-emerald)" }}>
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <div className="kpi-data">
                <span className="kpi-label">Rescued &amp; Resolved</span>
                <h3 className="kpi-value" id="kpi-emergency-resolved">0</h3>
                <span className="kpi-subtext" style={{ color: "var(--accent-emerald)", fontWeight: "600" }}>Protected citizens</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="card" style={{ marginBottom: "20px", padding: "16px" }}>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "1", minWidth: "260px", position: "relative" }}>
                <i className="fa-solid fa-magnifying-glass" style={{ position: "absolute", left: "12px", top: "12px", color: "#94a3b8" }}></i>
                <input type="text" id="emergency-filter-search" className="form-control" placeholder="Search by SOS ref, location, informant, or phone..." style={{ paddingLeft: "36px" }} />
              </div>
              <div style={{ minWidth: "180px" }}>
                <select id="emergency-filter-category" className="form-control">
                  <option value="ALL">All Categories</option>
                  <option value="Natural Disaster">Natural Disaster</option>
                  <option value="Threatening / Extortion">Threatening / Extortion</option>
                  <option value="Snatching & Robbery">Snatching &amp; Robbery</option>
                  <option value="Assault & Violence">Assault &amp; Violence</option>
                  <option value="Medical & Accident">Medical &amp; Accident</option>
                  <option value="Community Hazard">Community Hazard</option>
                </select>
              </div>
              <div style={{ minWidth: "150px" }}>
                <select id="emergency-filter-severity" className="form-control">
                  <option value="ALL">All Severities</option>
                  <option value="CRITICAL">Critical Only</option>
                  <option value="HIGH">High Priority</option>
                  <option value="MODERATE">Moderate</option>
                </select>
              </div>
              <div style={{ minWidth: "170px" }}>
                <select id="emergency-filter-status" className="form-control">
                  <option value="ALL">All Statuses</option>
                  <option value="ACTIVE_ALERT">Active Alert</option>
                  <option value="INVESTIGATING">Investigating</option>
                  <option value="PETITION_FILED">Petition Filed</option>
                  <option value="DISPATCHED_TO_AUTHORITIES">Dispatched</option>
                  <option value="RESOLVED">Resolved / Rescued</option>
                </select>
              </div>
            </div>
          </div>

          {/* Emergency Incidents Table */}
          <div className="card">
            <div className="table-responsive">
              <table className="data-table" id="table-emergency-cases">
                <thead>
                  <tr>
                    <th>Ref / Time</th>
                    <th>Category &amp; Urgency</th>
                    <th>Location &amp; Coordinates</th>
                    <th>Informant &amp; Contact</th>
                    <th>Status &amp; Petition</th>
                    <th>Assigned Response Lead</th>
                    <th style={{ textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody id="tbody-emergency-cases">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ELECTIONS & CANDIDATES DIRECTORY CMS VIEW */}
        <section id="view-elections" className="content-view" data-role="admin">
          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-check-to-slot" style={{ color: "#2563eb" }}></i> Election Campaigns &amp; Candidates Directory</h1>
              <p className="view-subtitle">Lead and oversee election campaigns (State Assembly CM Elections, National PM Lok Sabha, and Local Bodies). Click any campaign box below to inspect its live status, manage candidate nominations, and filter by state or district.</p>
            </div>
            <div className="view-actions" style={{ display: "flex", gap: "10px" }}>
              <button className="btn btn-outline" id="btn-refresh-elections">
                <i className="fa-solid fa-rotate"></i> Refresh Directory
              </button>
              <button className="btn btn-primary" id="btn-open-create-election">
                <i className="fa-solid fa-plus"></i> Create Election Campaign
              </button>
            </div>
          </div>

          {/* Section Title for Campaigns */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
            <h3 style={{ fontSize: "16px", fontWeight: "800", color: "var(--text-primary)", margin: "0", display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="fa-solid fa-boxes-stacked" style={{ color: "#2563eb" }}></i> Active &amp; Upcoming Election Campaigns
              <span className="badge" id="badge-total-campaigns-count" style={{ background: "#e0e7ff", color: "#3730a3", fontSize: "11px", padding: "3px 8px" }}>3</span>
            </h3>
            <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "600" }}>
              <i className="fa-solid fa-hand-pointer" style={{ color: "#2563eb" }}></i> Click any campaign box to activate &amp; view all constituencies
            </span>
          </div>

          {/* Election Campaigns Card Grid (Box Format) */}
          <div className="election-campaigns-grid" id="election-campaigns-grid">
            {/* Dynamically populated campaign boxes (CM, PM, Local Body) */}
          </div>

          {/* KPI Metric Cards for Active Campaign */}
          <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", marginBottom: "24px" }}>
            <div className="stat-card" style={{ borderLeft: "4px solid #2563eb" }}>
              <div className="stat-icon" style={{ background: "rgba(37,99,235,0.1)", color: "#2563eb" }}><i className="fa-solid fa-landmark"></i></div>
              <div className="stat-info">
                <h3 id="kpi-elections-total-seats">--</h3>
                <p>Total Constituencies</p>
              </div>
            </div>
            <div className="stat-card" style={{ borderLeft: "4px solid #059669" }}>
              <div className="stat-icon" style={{ background: "rgba(5,150,105,0.1)", color: "#059669" }}><i className="fa-solid fa-user-check"></i></div>
              <div className="stat-info">
                <h3 id="kpi-elections-declared-seats">0</h3>
                <p>Declared Candidates</p>
              </div>
            </div>
            <div className="stat-card" style={{ borderLeft: "4px solid #f59e0b" }}>
              <div className="stat-icon" style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b" }}><i className="fa-solid fa-chair"></i></div>
              <div className="stat-info">
                <h3 id="kpi-elections-vacant-seats">--</h3>
                <p>Vacant Constituencies</p>
              </div>
            </div>
            <div className="stat-card" style={{ borderLeft: "4px solid #8b5cf6" }}>
              <div className="stat-icon" style={{ background: "rgba(139,92,246,0.1)", color: "#8b5cf6" }}><i className="fa-solid fa-id-card-clip"></i></div>
              <div className="stat-info">
                <h3 id="kpi-elections-eligible-members">0</h3>
                <p>Eligible Paid Members Pool</p>
              </div>
            </div>
          </div>

          {/* Active Election Profile Summary Banner */}
          <div className="card" style={{ marginBottom: "20px", padding: "18px 22px", background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)", color: "#ffffff", borderRadius: "12px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <span className="badge" style={{ background: "#2563eb", color: "white", fontSize: "11px", padding: "4px 10px" }} id="admin-election-code-badge">--</span>
                  <span className="badge" style={{ background: "#059669", color: "white", fontSize: "11px", padding: "4px 10px" }} id="admin-election-status-badge">UPCOMING</span>
                  <span className="badge" style={{ background: "#7c3aed", color: "white", fontSize: "11px", padding: "4px 10px" }} id="admin-election-type-badge">ELECTION</span>
                </div>
                <h2 id="admin-election-title-display" style={{ fontSize: "20px", fontWeight: "800", margin: "0 0 6px 0", color: "#ffffff" }}>
                  Loading Election Campaign...
                </h2>
                <p id="admin-election-desc-display" style={{ fontSize: "13px", color: "#94a3b8", margin: "0", maxWidth: "850px", lineHeight: "1.5" }}>
                  Loading election campaign overview and constituencies directory...
                </p>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <span style={{ fontSize: "13px", color: "#94a3b8" }}><i className="fa-solid fa-bullseye" style={{ color: "#f59e0b" }}></i> Majority Target: <strong id="admin-election-target-seats" style={{ color: "#ffffff" }}>--</strong></span>
                <button type="button" className="btn btn-sm btn-outline" id="btn-edit-selected-election" style={{ fontWeight: "700", color: "#38bdf8", borderColor: "rgba(56,189,248,0.4)", padding: "6px 14px", background: "rgba(56,189,248,0.1)" }}>
                  <i className="fa-solid fa-pen-to-square"></i> Edit Campaign
                </button>
                <button type="button" className="btn btn-sm btn-outline" id="btn-delete-selected-election" style={{ fontWeight: "700", color: "#f43f5e", borderColor: "rgba(244,63,94,0.4)", padding: "6px 14px", background: "rgba(244,63,94,0.1)" }}>
                  <i className="fa-solid fa-trash-can"></i> Delete
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Filter & Search Controls (State Filter for PM, District/City for CM) */}
          <div className="card" style={{ marginBottom: "20px" }}>
            <div className="card-body" style={{ display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "2", minWidth: "240px" }}>
                <div className="search-box">
                  <i className="fa-solid fa-magnifying-glass"></i>
                  <input type="text" id="election-filter-search" className="form-control" placeholder="Search constituency number, name, district, or candidate..." />
                </div>
              </div>
              {/* State Filter (Active for PM Election / Lok Sabha) */}
              <div id="container-filter-state" style={{ flex: "1.2", minWidth: "200px", display: "none" }}>
                <select id="election-filter-state" className="form-select">
                  <option value="ALL">All States &amp; UTs (All India)</option>
                  {/* Dynamically populated */}
                </select>
              </div>
              {/* City / District Filter */}
              <div id="container-filter-district" style={{ flex: "1.2", minWidth: "180px" }}>
                <select id="election-filter-district" className="form-select">
                  <option value="ALL">All Districts / Cities</option>
                  {/* Dynamically populated */}
                </select>
              </div>
              {/* Category Filter */}
              <div style={{ flex: "0.9", minWidth: "140px" }}>
                <select id="election-filter-category" className="form-select">
                  <option value="ALL">All Categories</option>
                  <option value="GEN">General (GEN)</option>
                  <option value="SC">Scheduled Caste (SC)</option>
                  <option value="ST">Scheduled Tribe (ST)</option>
                </select>
              </div>
              {/* Nomination Status Filter */}
              <div style={{ flex: "1", minWidth: "150px" }}>
                <select id="election-filter-status" className="form-select">
                  <option value="ALL">All Nomination Statuses</option>
                  <option value="DECLARED">Declared / Nominated</option>
                  <option value="OPEN">Open / Vacant</option>
                </select>
              </div>
              <div>
                <button type="button" className="btn btn-outline" id="btn-reset-election-filter" style={{ padding: "9px 15px" }}>
                  <i className="fa-solid fa-filter-circle-xmark"></i> Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Constituencies Directory Table */}
          <div className="card">
            <div className="card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid var(--border-color)", flexWrap: "wrap", gap: "10px" }}>
              <h3 style={{ fontSize: "16px", fontWeight: "700", margin: "0", display: "flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-list-ol" style={{ color: "#2563eb" }}></i>
                <span id="admin-constituencies-title">Constituencies Directory</span>
                <span className="badge" id="admin-constituencies-count-badge" style={{ background: "#e0e7ff", color: "#3730a3", marginLeft: "6px" }}>0</span>
              </h3>
              <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                <i className="fa-solid fa-circle-info" style={{ color: "#2563eb" }}></i> Strictly restricted to users with active paid membership plan. Free voter accounts cannot contest.
              </div>
            </div>
            <div className="table-responsive">
              <table className="data-table" id="table-election-constituencies">
                <thead>
                  <tr>
                    <th style={{ width: "70px" }} id="th-constituency-no">Seat #</th>
                    <th>Constituency Name &amp; Category</th>
                    <th>District</th>
                    <th>Total Electors</th>
                    <th>Contesting Candidate</th>
                    <th>Nomination Status</th>
                    <th style={{ textAlign: "right", width: "180px" }}>Actions</th>
                  </tr>
                </thead>
                <tbody id="tbody-election-constituencies">
                  {/* Dynamically populated */}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* MAINTENANCE MODE CMS VIEW */}
        <section id="view-maintenance" className="content-view">
          <div className="view-header">
            <div>
              <h1 className="view-title"><i className="fa-solid fa-screwdriver-wrench" style={{ color: "#f59e0b" }}></i> Website &amp; App Maintenance Mode</h1>
              <p className="view-subtitle">Enable or disable the public under-development maintenance screen with real-time toggle.</p>
            </div>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <a href="https://pppiconnect.com" target="_blank" className="btn btn-outline" style={{ textDecoration: "none" }}>
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Preview Website
              </a>
            </div>
          </div>

          {/* Status Indicator Card */}
          <div className="settings-card" id="maintenance-status-card" style={{ border: "2px solid var(--border-color)", marginBottom: "20px", transition: "all 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "15px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <span id="maintenance-status-pill" className="pill-tag" style={{ background: "rgba(16,185,129,0.15)", color: "#10b981", fontWeight: "800", fontSize: "13px", padding: "6px 14px" }}>
                    <i className="fa-solid fa-circle-check"></i> WEBSITE IS LIVE
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }} id="maintenance-last-updated">Updated: Just now</span>
                </div>
                <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--text-primary)", margin: "0" }} id="maintenance-headline-preview">
                  Currently Website & Mobile App Under Development
                </h3>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: "4px 0 0 0" }}>
                  When Maintenance Mode is ON, visitors to the portal will see the under-development screen with both official party banners.
                </p>
              </div>

              <div>
                <button type="button" className="btn btn-primary" id="btn-toggle-maintenance" style={{ padding: "10px 24px", fontSize: "14px", fontWeight: "700" }}>
                  <i className="fa-solid fa-power-off"></i> Enable Maintenance Mode
                </button>
              </div>
            </div>
          </div>

          {/* Customization Form Card */}
          <div className="settings-card">
            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "var(--text-primary)", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <i className="fa-solid fa-pen-to-square" style={{ color: "var(--primary)" }}></i> Maintenance Screen Content & Banners
            </h3>
            
            <form id="form-maintenance-settings">
              <div className="form-group">
                <label className="form-label">Prominent Headline Text *</label>
                <input type="text" className="form-control" id="maintenance-input-headline" defaultValue="Currently Website & Mobile App Under Development" required />
              </div>

              <div className="form-group">
                <label className="form-label">Subtitle / Notice Text</label>
                <textarea className="form-control" id="maintenance-input-subtext" rows="3" defaultValue={"Our mobile app and web services will be fully operational shortly."} />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Support Helpline</label>
                  <input type="text" className="form-control" id="maintenance-input-phone" defaultValue="+91 7259798393" />
                </div>
                <div className="form-group">
                  <label className="form-label">Support Email</label>
                  <input type="email" className="form-control" id="maintenance-input-email" defaultValue="bpasha46@gmail.com" />
                </div>
              </div>

              {/* Banner Preview Gallery */}
              <div className="form-group">
                <label className="form-label">Official Display Banner Rendered on Maintenance Screen</label>
                <div style={{ background: "var(--bg-primary)", border: "1px solid var(--border-color)", borderRadius: "8px", padding: "12px", textAlign: "center", marginTop: "8px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "700", color: "var(--text-secondary)", marginBottom: "8px" }}>Official Party Banner (Horizontal)</div>
                  <img src="https://pppiconnect.com/images/maintenance/pppi_horizontal_banner.jpg" alt="Official Party Banner" style={{ maxHeight: "180px", maxWidth: "100%", borderRadius: "6px", objectFit: "contain" }} onError={(e) => { e.currentTarget.src = '/images/maintenance/pppi_horizontal_banner.jpg'; }} />
                </div>
              </div>

              <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
                <button type="submit" className="btn btn-primary" id="btn-save-maintenance-content">
                  <i className="fa-solid fa-floppy-disk"></i> Save Content Settings
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* 7. SETTINGS VIEW */}
        <section id="view-settings" className="content-view">

          <div className="view-header">
            <div>
              <h1 className="view-title">System Settings</h1>
              <p className="view-subtitle">General administration, maintenance triggers, and API configurations.</p>
            </div>
          </div>

          {/* Direct Maintenance Mode Control in System Settings */}
          <div className="settings-card" id="settings-maintenance-card" style={{ marginBottom: "20px", border: "2px solid var(--border-color)", transition: "all 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", marginBottom: "14px" }}>
              <div>
                <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "6px", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
                  <i className="fa-solid fa-wrench" style={{ color: "#f59e0b" }}></i> Website & Mobile App Maintenance Mode
                </h3>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span id="settings-maintenance-status-pill" className="pill-tag" style={{ background: "rgba(16,185,129,0.15)", color: "#10b981", fontWeight: "800", fontSize: "12px", padding: "4px 12px" }}>
                    <i className="fa-solid fa-circle-check"></i> WEBSITE IS LIVE
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--text-muted)" }} id="settings-maintenance-last-updated">Real-time sync active</span>
                </div>
              </div>

              <div>
                <button type="button" className="btn btn-primary" id="btn-toggle-maintenance-settings" style={{ padding: "10px 22px", fontWeight: "700" }}>
                  <i className="fa-solid fa-power-off"></i> Turn ON Maintenance Mode
                </button>
              </div>
            </div>

            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "14px" }}>
              When Maintenance Mode is ON, visitors to the portal will see the under-development screen with both official party banners.
            </p>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button className="btn btn-outline btn-sm" id="btn-settings-go-maintenance" style={{ fontWeight: "700" }}>
                <i className="fa-solid fa-images"></i> Manage Banners & Full Customization
              </button>
              <a href="https://pppiconnect.com" target="_blank" className="btn btn-outline btn-sm" style={{ textDecoration: "none", fontWeight: "700" }}>
                <i className="fa-solid fa-arrow-up-right-from-square"></i> Preview Website
              </a>
            </div>
          </div>

          <div className="settings-card">
            <div className="form-group">
              <label className="form-label">Backend Node API Server Base URL</label>
              <input type="text" className="form-control" id="settings-api-url" defaultValue="https://api.pppiconnect.com/api" />
            </div>
            <div className="form-group">
              <label className="form-label">Razorpay Mode</label>
              <input type="text" className="form-control" defaultValue="Razorpay Test Mode Active (rzp_test_1DP5AxOIaaFiE5)"
                readOnly />
            </div>
            <button className="btn btn-primary" id="btn-save-settings">Save Settings</button>
          </div>
        </section>

        {/* =========================================================================
             SELLER MARKETPLACE PORTAL - 4 DEDICATED SELLER VIEWS
             ========================================================================= */}

        {/* 1. SELLER DASHBOARD VIEW */}
        <section id="view-seller-dashboard" className="content-view">
          <div className="view-header">
            <div>
              <h2 className="view-title">
                <i className="fa-solid fa-store" style={{ color: "#16a34a" }}></i>
                <span id="seller-dash-store-name">Seller Store Dashboard</span>
              </h2>
              <p className="view-subtitle" id="seller-dash-subtitle">Verified Green Card Seller Management Portal</p>
            </div>
            <div className="view-actions">
              <button className="btn btn-primary" id="btn-seller-dash-add-product">
                <i className="fa-solid fa-plus"></i> Add New Product
              </button>
              <button className="btn btn-outline" id="btn-seller-dash-refresh">
                <i className="fa-solid fa-arrows-rotate"></i> Refresh
              </button>
            </div>
          </div>

          {/* Banner Notice */}
          <div style={{ background: "linear-gradient(135deg, rgba(22, 163, 74, 0.12), rgba(2, 132, 199, 0.08))", border: "1px solid rgba(22, 163, 74, 0.25)", borderRadius: "12px", padding: "16px 20px", marginBottom: "24px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", background: "#16a34a", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "20px" }}>
                <i className="fa-solid fa-hand-holding-heart"></i>
              </div>
              <div>
                <h4 style={{ margin: "0", fontSize: "15px", fontWeight: "700", color: "var(--text-primary)" }}>PPPI Member Marketplace Partnership</h4>
                <p style={{ margin: "3px 0 0", fontSize: "13px", color: "var(--text-muted)" }}>
                  20% of sales automatically contributes to the Party Welfare &amp; Farmer Support Fund. Weekly payouts are credited every Monday.
                </p>
              </div>
            </div>
            <span className="badge" style={{ background: "#16a34a", color: "white", fontSize: "12px", padding: "6px 12px", borderRadius: "20px" }}>
              <i className="fa-solid fa-circle-check"></i> Green Card Active
            </span>
          </div>

          {/* Metric Stat Cards */}
          <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px", marginBottom: "24px" }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(22, 163, 74, 0.15)", color: "#16a34a" }}>
                <i className="fa-solid fa-indian-rupee-sign"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Revenue</span>
                <h3 className="stat-value" id="seller-dash-revenue">₹0</h3>
                <span className="stat-trend positive"><i className="fa-solid fa-arrow-up"></i> Gross sales</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-cart-shopping"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Total Orders</span>
                <h3 className="stat-value" id="seller-dash-orders-count">0</h3>
                <span className="stat-trend" style={{ color: "var(--text-muted)" }}><i className="fa-solid fa-box"></i> Buyer orders</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(234, 88, 12, 0.15)", color: "#ea580c" }}>
                <i className="fa-solid fa-truck-ramp-box"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Pending Shipments</span>
                <h3 className="stat-value" id="seller-dash-pending-count">0</h3>
                <span className="stat-trend" style={{ color: "#ea580c" }}><i className="fa-solid fa-clock"></i> Action required</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10b981" }}>
                <i className="fa-solid fa-building-columns"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Weekly Payout Balance</span>
                <h3 className="stat-value" id="seller-dash-payout-balance">₹0</h3>
                <span className="stat-trend positive"><i className="fa-solid fa-shield"></i> Ready for transfer</span>
              </div>
            </div>
          </div>

          {/* Dual Column: Recent Orders & Bank Profile */}
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "20px", alignItems: "start" }}>
            {/* Recent Orders Requiring Dispatch */}
            <div className="card" style={{ padding: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h3 style={{ margin: "0", fontSize: "16px", fontWeight: "700", color: "var(--text-primary)" }}>
                  <i className="fa-solid fa-truck-fast" style={{ color: "#ea580c" }}></i> Recent Orders for Courier Dispatch
                </h3>
                <button className="btn btn-outline btn-sm" id="btn-seller-view-all-orders">View All Orders</button>
              </div>
              <div className="table-responsive">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Order No</th>
                      <th>Customer &amp; Shipping Address</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody id="seller-dash-recent-orders-tbody">
                    <tr><td colSpan="6" style={{ textAlign: "center", padding: "24px", color: "var(--text-muted)" }}>Loading recent seller orders...</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Seller Store & Bank Particulars */}
            <div className="card" style={{ padding: "20px" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: "16px", fontWeight: "700", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
                <i className="fa-solid fa-building-columns" style={{ color: "#16a34a" }}></i> Bank Details for Weekly Payouts
              </h3>
              <div id="seller-dash-bank-card" style={{ background: "var(--bg-hover)", borderRadius: "12px", padding: "16px" }}>
                <div style={{ marginBottom: "10px" }}>
                  <span style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: "600" }}>Store Name</span>
                  <div id="seller-info-store-name" style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-primary)" }}>—</div>
                </div>
                <div style={{ marginBottom: "10px" }}>
                  <span style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: "600" }}>Bank Name</span>
                  <div id="seller-info-bank-name" style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>—</div>
                </div>
                <div style={{ marginBottom: "10px" }}>
                  <span style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: "600" }}>Account Holder</span>
                  <div id="seller-info-account-holder" style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>—</div>
                </div>
                <div style={{ marginBottom: "10px" }}>
                  <span style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: "600" }}>Account Number</span>
                  <div id="seller-info-account-no" style={{ fontSize: "14px", fontWeight: "700", fontFamily: "monospace", color: "var(--text-primary)" }}>—</div>
                </div>
                <div>
                  <span style={{ fontSize: "11px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: "600" }}>IFSC Code</span>
                  <div id="seller-info-ifsc" style={{ fontSize: "14px", fontWeight: "700", fontFamily: "monospace", color: "#16a34a" }}>—</div>
                </div>
              </div>
              <p style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "12px", lineHeight: "1.4" }}>
                <i className="fa-solid fa-lock"></i> Bank accounts submitted during Green Card Plan registration are verified by party treasury for weekly earnings transfers.
              </p>
            </div>
          </div>
        </section>

        {/* 2. SELLER PRODUCTS & STOCK MANAGEMENT VIEW */}
        <section id="view-seller-products" className="content-view">
          <div className="view-header">
            <div>
              <h2 className="view-title">
                <i className="fa-solid fa-boxes-stacked" style={{ color: "#0284c7" }}></i> My Products &amp; Stock Management
              </h2>
              <p className="view-subtitle">Manage inventory, stock quantities, and availability for all mobile app members</p>
            </div>
            <div className="view-actions">
              <button className="btn btn-primary" id="btn-seller-add-product">
                <i className="fa-solid fa-plus"></i> Add New Product
              </button>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="table-controls" style={{ marginBottom: "18px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <div className="search-box" style={{ flex: "1", minWidth: "240px" }}>
              <i className="fa-solid fa-magnifying-glass"></i>
              <input type="text" id="seller-products-search" className="form-control" placeholder="Search by title or category..." />
            </div>
            <select id="seller-products-stock-filter" className="form-control" style={{ width: "180px" }}>
              <option value="ALL">All Stock Status</option>
              <option value="IN_STOCK">In Stock Only</option>
              <option value="OUT_OF_STOCK">Out of Stock Only</option>
            </select>
          </div>

          {/* Products Table */}
          <div className="card" style={{ padding: "0" }}>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock Qty</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody id="seller-products-tbody">
                  <tr><td colSpan="6" style={{ textAlign: "center", padding: "24px", color: "var(--text-muted)" }}>Loading products...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 3. SELLER ORDERS & COURIER DISPATCH VIEW */}
        <section id="view-seller-orders" className="content-view">
          <div className="view-header">
            <div>
              <h2 className="view-title">
                <i className="fa-solid fa-truck-fast" style={{ color: "#ea580c" }}></i> Orders &amp; Courier Shipping
              </h2>
              <p className="view-subtitle">View customer delivery addresses, pack parcels, assign courier tracking, and update status</p>
            </div>
            <div className="view-actions">
              <button className="btn btn-outline" id="btn-seller-orders-refresh">
                <i className="fa-solid fa-arrows-rotate"></i> Refresh Orders
              </button>
            </div>
          </div>

          {/* Order Filter Tabs */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "18px", flexWrap: "wrap" }}>
            <button className="btn btn-sm btn-primary filter-order-btn" data-filter="ALL">All Orders</button>
            <button className="btn btn-sm btn-outline filter-order-btn" data-filter="ORDER_ACCEPTED">Action Required (Accepted)</button>
            <button className="btn btn-sm btn-outline filter-order-btn" data-filter="SHIPPED">Shipped</button>
            <button className="btn btn-sm btn-outline filter-order-btn" data-filter="DELIVERED">Delivered</button>
            <button className="btn btn-sm btn-outline filter-order-btn" data-filter="OUT_OF_STOCK">Out of Stock</button>
          </div>

          {/* Orders List Container */}
          <div id="seller-orders-list-container">
            <div style={{ textAlign: "center", padding: "40px", color: "var(--text-muted)" }}>Loading orders...</div>
          </div>
        </section>

        {/* 4. SELLER EARNINGS & WEEKLY PAYOUTS VIEW */}
        <section id="view-seller-payouts" className="content-view">
          <div className="view-header">
            <div>
              <h2 className="view-title">
                <i className="fa-solid fa-sack-dollar" style={{ color: "#10b981" }}></i> Seller Earnings &amp; Weekly Payouts
              </h2>
              <p className="view-subtitle">Track net earnings, 20% party fund deductions, and weekly bank payouts</p>
            </div>
            <div className="view-actions">
              <button className="btn btn-primary" id="btn-admin-transfer-payout" style={{ display: "none" }}>
                <i className="fa-solid fa-money-bill-transfer"></i> Record Weekly Bank Transfer
              </button>
            </div>
          </div>

          {/* Payout Summary Cards */}
          <div className="stats-grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px", marginBottom: "24px" }}>
            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(22, 163, 74, 0.15)", color: "#16a34a" }}>
                <i className="fa-solid fa-coins"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Gross Sales Total</span>
                <h3 className="stat-value" id="payout-gross-sales">₹0</h3>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(239, 68, 68, 0.15)", color: "#ef4444" }}>
                <i className="fa-solid fa-hand-holding-heart"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Party Fund (20%)</span>
                <h3 className="stat-value" id="payout-party-fund">₹0</h3>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(16, 185, 129, 0.15)", color: "#10b981" }}>
                <i className="fa-solid fa-wallet"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Net Seller Earnings</span>
                <h3 className="stat-value" id="payout-net-earnings">₹0</h3>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon" style={{ background: "rgba(2, 132, 199, 0.15)", color: "#0284c7" }}>
                <i className="fa-solid fa-calendar-check"></i>
              </div>
              <div className="stat-info">
                <span className="stat-label">Payout Schedule</span>
                <h3 className="stat-value" style={{ fontSize: "18px" }}>Every Monday</h3>
              </div>
            </div>
          </div>

          {/* Payout History Table */}
          <div className="card" style={{ padding: "20px" }}>
            <h3 style={{ margin: "0 0 16px", fontSize: "16px", fontWeight: "700", color: "var(--text-primary)" }}>
              <i className="fa-solid fa-clock-rotate-left"></i> Weekly Payout Transfers
            </h3>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Payout Ref</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Bank Account</th>
                    <th>Transaction UTR</th>
                    <th>Transferred Date</th>
                  </tr>
                </thead>
                <tbody id="seller-payouts-tbody">
                  <tr><td colSpan="6" style={{ textAlign: "center", padding: "24px", color: "var(--text-muted)" }}>Loading payout records...</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
