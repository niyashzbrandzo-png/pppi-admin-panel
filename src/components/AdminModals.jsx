'use client';

export default function AdminModals() {
  return (
    <>
  {/* MODAL 5: Event Attendees Registrations List */}
  <div className="modal-backdrop" id="modal-event-registrations">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <div>
          <h3 id="modal-event-reg-title">Event Attendee Registrations</h3>
          <p style={{ fontSize: "12px", color: "var(--text-muted)" }} id="modal-event-reg-subtitle">Registered Members</p>
        </div>
        <button className="modal-close" data-close-modal="modal-event-registrations"><i
            className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>User / Member Name</th>
                <th>Mobile Number</th>
                <th>Email Address</th>
                <th>Registered At</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody id="modal-event-reg-tbody">
              {/* Dynamically populated */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>



  {/* MODAL 1: Create/Edit Event Modal */}
  <div className="modal-backdrop" id="modal-event">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3 id="modal-event-title">Create New Event</h3>
        <button className="modal-close" data-close-modal="modal-event"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-event">
          <div className="form-group">
            <label className="form-label">Event Title *</label>
            <input type="text" id="event-input-title" className="form-control" required
              placeholder="e.g. PPPI Annual Leadership Summit 2026" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Event Date *</label>
              <input type="date" id="event-input-date" className="form-control" required />
            </div>
            <div className="form-group">
              <label className="form-label">Time *</label>
              <input type="time" id="event-input-time" className="form-control" required />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Venue / Location *</label>
            <input type="text" id="event-input-venue" className="form-control" required
              placeholder="e.g. Grand Convention Center, Chennai / Online Webinar" />
          </div>
          <div className="form-group">
            <label className="form-label">Banner Image (Upload File to Cloudinary or Enter URL)</label>
            <input type="file" id="event-input-banner-file" className="form-control" accept="image/*,video/*" style={{ marginBottom: "8px" }} />
            <input type="url" id="event-input-banner" className="form-control"
              placeholder="Or enter image URL (https://res.cloudinary.com/...)" />
          </div>

          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea id="event-input-desc" className="form-control" rows="4" required
              placeholder="Describe the purpose, agenda, and speakers for this event..." />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-event">Cancel</button>
            <button type="submit" className="btn btn-primary">Save & Publish Event</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL 2: Create/Edit Plan Modal */}
  <div className="modal-backdrop" id="modal-plan">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3 id="modal-plan-title">Add Membership Plan</h3>
        <button className="modal-close" data-close-modal="modal-plan"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-plan">
          <input type="hidden" id="plan-input-id" />
          <div className="form-group">
            <label className="form-label">Plan Name *</label>
            <input type="text" id="plan-input-name" className="form-control" required placeholder="e.g. Platinum Plan" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Price (₹) *</label>
              <input type="number" id="plan-input-price" className="form-control" required placeholder="15000" />
            </div>
            <div className="form-group">
              <label className="form-label">Popular Tag</label>
              <select id="plan-input-popular" className="form-select">
                <option value="false">No</option>
                <option value="true">Yes (Featured)</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Benefits (Comma separated)</label>
            <textarea id="plan-input-benefits" className="form-control" rows="3"
              placeholder="Full Voting Rights, Priority Support, Annual Meet Pass" />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-plan">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-plan">Save Membership Plan</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL 3: User Details Drawer/Modal */}
  <div className="modal-backdrop" id="modal-user-detail">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <h3>User Profile Details</h3>
        <button className="modal-close" data-close-modal="modal-user-detail"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" id="modal-user-detail-content" style={{ maxHeight: "70vh", overflowY: "auto" }}>
        {/* Dynamically populated user details */}
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline" data-close-modal="modal-user-detail">Close</button>
      </div>
    </div>
  </div>
  {/* MODAL: Event Registrations List */}
  <div className="modal-backdrop" id="modal-event-registrations">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <div>
          <h3 id="modal-event-reg-title" style={{ fontSize: "18px", fontWeight: "700" }}>Event Registrations</h3>
          <p id="modal-event-reg-subtitle" style={{ fontSize: "13px", color: "var(--text-muted)", marginTop: "2px" }}>Loading
            attendees...</p>
        </div>
        <button className="modal-close" data-close-modal="modal-event-registrations"><i
            className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ maxHeight: "60vh", overflowY: "auto" }}>
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Member Name</th>
                <th>Mobile Number</th>
                <th>Email</th>
                <th>Registration Date</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody id="modal-event-reg-tbody">
              {/* Dynamically populated */}
            </tbody>
          </table>
        </div>
      </div>
      <div className="modal-footer">
        <button type="button" className="btn btn-outline" data-close-modal="modal-event-registrations">Close</button>
      </div>
    </div>
  </div>

  {/* MODAL: Create / Edit Fund Modal */}
  <div className="modal-backdrop" id="modal-fund">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3 id="modal-fund-title">Create New Party Fund</h3>
        <button className="modal-close" data-close-modal="modal-fund"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-fund">
          <input type="hidden" id="fund-input-id" defaultValue="" />
          <div className="form-group">
            <label className="form-label">Fund Title *</label>
            <input type="text" id="fund-input-title" className="form-control" required
              placeholder="e.g. Disaster Relief & Aid Fund" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Target Amount (₹) *</label>
              <input type="number" id="fund-input-target" className="form-control" required placeholder="1000000" />
            </div>
            <div className="form-group">
              <label className="form-label">Already Raised (₹)</label>
              <input type="number" id="fund-input-raised" className="form-control" placeholder="0" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Icon Identifier</label>
            <select id="fund-input-icon" className="form-select">
              <option value="volunteer_activism">Volunteer & Activism (Default)</option>
              <option value="how_to_vote">Election & Vote</option>
              <option value="agriculture">Farmer & Rural</option>
              <option value="school">Youth & Education</option>
              <option value="medical_services">Disaster & Relief</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Description *</label>
            <textarea id="fund-input-desc" className="form-control" rows="3" required
              placeholder="Briefly describe the purpose of this party fund..." />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-fund">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-fund">Save Fund</button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Broadcast Push Notification Modal */}
  <div className="modal-backdrop" id="modal-notification">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3 id="modal-notif-title"><i className="fa-solid fa-paper-plane" style={{ color: "var(--primary-color)" }}></i> Send Push
          Announcement</h3>
        <button className="modal-close" data-close-modal="modal-notification"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-notification">
          <div className="form-group">
            <label className="form-label">Announcement Title *</label>
            <input type="text" id="notif-input-title" className="form-control" required
              placeholder="e.g. Party Rally Update" />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Notification Type</label>
              <select id="notif-input-type" className="form-select">
                <option value="BROADCAST">BroadCast / General</option>
                <option value="ANNOUNCEMENT">Official Announcement</option>
                <option value="ALERT">Urgent Alert</option>
                <option value="EVENT">Event Invitation</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Select Recipient User</label>
              <select id="notif-input-target-user" className="form-select">
                <option value="">All Users (Broadcast)</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Message Content *</label>
            <textarea id="notif-input-body" className="form-control" rows="4" required
              placeholder="Type the push notification message body here..." />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-notification">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-send-notif">
              <i className="fa-solid fa-paper-plane"></i> Send Push Notification
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Add Manifesto Topic Modal */}
  <div className="modal-backdrop" id="modal-manifesto">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <h3><i className="fa-solid fa-book-open" style={{ color: "var(--primary)" }}></i> Add Manifesto Charter Pillar</h3>
        <button className="modal-close" data-close-modal="modal-manifesto"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-manifesto">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Pillar / Policy Title *</label>
              <input type="text" id="manifesto-input-title" className="form-control" placeholder="e.g. Free Smart Education" required />
            </div>
            <div className="form-group">
              <label className="form-label">Category Sector</label>
              <select id="manifesto-input-category" className="form-select">
                <option value="Education">Education</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Employment">Employment & Skill</option>
                <option value="Women">Women Safety & Rights</option>
                <option value="Youth">Youth Development</option>
                <option value="Agriculture">Agriculture & Farming</option>
                <option value="Digital">Digital Governance</option>
                <option value="Infrastructure">Infrastructure</option>
                <option value="Environment">Environment</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Subtitle / Key Promise</label>
              <input type="text" id="manifesto-input-subtitle" className="form-control" placeholder="e.g. Universal Telemedicine & Free Medicines" />
            </div>
            <div className="form-group">
              <label className="form-label">FontAwesome Icon Class</label>
              <input type="text" id="manifesto-input-icon" className="form-control" placeholder="e.g. fa-graduation-cap" defaultValue="fa-book-open" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Feature Banner Image (Upload or URL)</label>
            <input type="file" id="manifesto-input-file" className="form-control" accept="image/*" />
            <input type="text" id="manifesto-input-image" className="form-control" placeholder="Or paste Cloudinary / Direct Image URL..." style={{ marginTop: "6px" }} />
            <div id="manifesto-upload-status"></div>
          </div>
          <div className="form-group">
            <label className="form-label">Full Policy Description & Manifesto Content *</label>
            <textarea id="manifesto-input-content" className="form-control" rows="5" placeholder="Detailed explanation of the manifesto charter..." required />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-manifesto">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-manifesto">
              <i className="fa-solid fa-plus"></i> Save Manifesto Topic
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Add Gallery Item Modal */}
  <div className="modal-backdrop" id="modal-gallery">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3><i className="fa-solid fa-images" style={{ color: "var(--primary)" }}></i> Add Gallery Highlight</h3>
        <button className="modal-close" data-close-modal="modal-gallery"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-gallery">
          <div className="form-group">
            <label className="form-label">Photo Title *</label>
            <input type="text" id="gallery-input-title" className="form-control" placeholder="e.g. National Youth Rally 2026" required />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <select id="gallery-input-category" className="form-select">
              <option value="Events">Political Events</option>
              <option value="Community Service">Community Service</option>
              <option value="Meetings">Executive Meetings</option>
              <option value="Campaigns">Campaigns</option>
              <option value="Volunteers">Volunteers</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Photo File (Upload to Cloudinary or Direct URL) *</label>
            <input type="file" id="gallery-input-file" className="form-control" accept="image/*" />
            <input type="text" id="gallery-input-image" className="form-control" placeholder="Or paste Image URL..." style={{ marginTop: "6px" }} />
            <div id="gallery-upload-status"></div>
          </div>
          <div className="form-group">
            <label className="form-label">Caption / Description</label>
            <textarea id="gallery-input-desc" className="form-control" rows="2" placeholder="Brief caption for this photo..." />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-gallery">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-gallery">
              <i className="fa-solid fa-cloud-arrow-up"></i> Save Gallery Photo
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Add News Letter Modal */}
  <div className="modal-backdrop" id="modal-newsletter">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <h3><i className="fa-solid fa-newspaper" style={{ color: "#0284c7" }}></i> Add News Letter / Founder Press Meet</h3>
        <button className="modal-close" data-close-modal="modal-newsletter"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-newsletter">
          <div className="form-row">
            <div className="form-group" style={{ flex: "2" }}>
              <label className="form-label">News Letter / Press Meet Title *</label>
              <input type="text" id="newsletter-input-title" className="form-control" placeholder="e.g. Historic Press Meet of Founder President Mr. B S Vahid Pasha" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label">Category</label>
              <select id="newsletter-input-category" className="form-select">
                <option value="Press Meet">Press Meet</option>
                <option value="Official Bulletin">Official Bulletin</option>
                <option value="Special Address">Special Address</option>
                <option value="Electoral Vision">Electoral Vision</option>
                <option value="Press Statement">Press Statement</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Subtitle / Press Venue</label>
              <input type="text" id="newsletter-input-subtitle" className="form-control" placeholder="e.g. Official Address from DALASANUR Central Secretariat" />
            </div>
            <div className="form-group">
              <label className="form-label">Author / Key Spokesperson</label>
              <input type="text" id="newsletter-input-author" className="form-control" defaultValue="Mr. B S Vahid Pasha - Founder & National President" />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Media Type (Image or Video)</label>
              <select id="newsletter-input-media-type" className="form-select">
                <option value="image">Image / Press Photo</option>
                <option value="video">Video (MP4 / Direct)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Media File (Upload Image or Video)</label>
              <input type="file" id="newsletter-input-media-file" className="form-control" accept="image/*,video/*" />
              <input type="text" id="newsletter-input-media-url" className="form-control" placeholder="Or paste Image / Video direct URL..." style={{ marginTop: "6px" }} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Downloadable Document Attachment (PDF, DOC, DOCX)</label>
            <input type="file" id="newsletter-input-doc-file" className="form-control" accept=".pdf,.doc,.docx,.txt" />
            <input type="text" id="newsletter-input-doc-url" className="form-control" placeholder="Or paste PDF / Document direct URL..." style={{ marginTop: "6px" }} />
          </div>
          <div className="form-group">
            <label className="form-label">Full Press Meet Description & Transcript *</label>
            <textarea id="newsletter-input-description" className="form-control" rows="6" placeholder="Complete statement of the founder, key resolutions, and message for voters..." required />
          </div>
          <div id="newsletter-upload-status" style={{ marginBottom: "12px" }}></div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-newsletter">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-newsletter" style={{ background: "#0284c7", borderColor: "#0284c7" }}>
              <i className="fa-solid fa-paper-plane"></i> Proceed & Publish News Letter
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Add Publicity / Poster Modal */}
  <div className="modal-backdrop" id="modal-publicity">
    <div className="modal-dialog modal-lg">
      <div className="modal-header">
        <h3><i className="fa-solid fa-photo-film" style={{ color: "#059669" }}></i> Add Official Poster, Banner or Publicity Asset</h3>
        <button className="modal-close" data-close-modal="modal-publicity"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body">
        <form id="form-publicity">
          <div className="form-row">
            <div className="form-group" style={{ flex: "2" }}>
              <label className="form-label">Poster / Banner Title *</label>
              <input type="text" id="publicity-input-title" className="form-control" placeholder="e.g. Official PPPI Election Campaign Proclamation Poster 2026" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label">Category</label>
              <select id="publicity-input-category" className="form-select">
                <option value="Campaign Poster">Campaign Poster</option>
                <option value="Flex Banner">Flex Banner</option>
                <option value="Event Flyer">Event Flyer</option>
                <option value="Videos &amp; Reels">Videos &amp; Reels</option>
                <option value="Official Notice">Official Notice</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Orientation</label>
              <select id="publicity-input-orientation" className="form-select">
                <option value="portrait">Portrait (Wall Poster / Social Flyer / Reel)</option>
                <option value="landscape">Landscape (Wide Flex / Stage Hoarding)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Asset Format (Image, Video, or PDF)</label>
              <select id="publicity-input-media-type" className="form-select">
                <option value="image">Image (JPG, PNG, WebP)</option>
                <option value="video">Video (MP4, Reel)</option>
                <option value="pdf">Document / PDF</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Upload Poster / Banner File (Image, Video, or PDF) *</label>
            <input type="file" id="publicity-input-media-file" className="form-control" accept="image/*,video/*,.pdf" />
            <input type="text" id="publicity-input-media-url" className="form-control" placeholder="Or paste direct image / video / PDF URL..." style={{ marginTop: "6px" }} />
          </div>
          <div className="form-group">
            <label className="form-label">Description &amp; Printing Guidelines *</label>
            <textarea id="publicity-input-description" className="form-control" rows="4" placeholder="Brief description of the poster, message, dimensions (e.g. 12x18 / 6x3 flex), and usage guidelines..." required />
          </div>
          <div id="publicity-upload-status" style={{ marginBottom: "12px" }}></div>
          <div className="modal-footer">
            <button type="button" className="btn btn-outline" data-close-modal="modal-publicity">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-publicity" style={{ background: "#059669", borderColor: "#059669" }}>
              <i className="fa-solid fa-cloud-arrow-up"></i> Save &amp; Publish Poster
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Confidential Complaint Dossier Modal */}
  <div className="modal-backdrop" id="modal-complaint-dossier">
    <div className="modal-dialog modal-xl" style={{ maxWidth: "960px" }}>
      <div className="modal-header" style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)", color: "#fff", borderBottom: "3px solid #ef4444" }}>
        <div>
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px", margin: "0", color: "#fff" }}>
            <i className="fa-solid fa-shield-halved" style={{ color: "#f87171" }}></i> 
            <span id="dossier-modal-title">Confidential Citizen Complaint Dossier</span>
          </h3>
          <span style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "700", textTransform: "uppercase" }}>OFFICIAL POLICE/FIR-STYLE LEGAL RECORD • PPPI CENTRAL LEGAL CELL</span>
        </div>
        <button className="modal-close" data-close-modal="modal-complaint-dossier" style={{ color: "#fff" }}><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" id="dossier-modal-body" style={{ padding: "22px", maxHeight: "80vh", overflowY: "auto" }}>
        {/* Dossier Content Rendered Dynamically */}
      </div>
    </div>
  </div>

  
  {/* MODAL: Post / Edit Job Vacancy */}
  <div className="modal-backdrop" id="modal-job-editor">
    <div className="modal-dialog modal-lg" style={{ maxWidth: "820px" }}>
      <div className="modal-header">
        <h3 id="job-modal-title"><i className="fa-solid fa-briefcase" style={{ color: "#0284c7" }}></i> Post New Job Vacancy</h3>
        <button className="modal-close" data-close-modal="modal-job-editor"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "22px", maxHeight: "80vh", overflowY: "auto" }}>
        <form id="form-job-editor">
          <input type="hidden" id="job-input-id" defaultValue="" />

          <div className="form-row">
            <div className="form-group" style={{ flex: "2" }}>
              <label className="form-label">Job Title *</label>
              <input type="text" id="job-input-title" className="form-control" placeholder="e.g. Solar Grid Maintenance Technician" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label">Hiring Company Name *</label>
              <input type="text" id="job-input-company" className="form-control" placeholder="e.g. Pasha GreenTech Solutions" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label">Company Logo (Cloudinary)</label>
              <input type="file" id="job-input-logo-file" className="form-control" accept="image/*" />
              <input type="hidden" id="job-input-logo-url" defaultValue="" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Department / Sector</label>
              <input type="text" id="job-input-dept" className="form-control" placeholder="e.g. Engineering, Logistics, Accounts" />
            </div>
            <div className="form-group">
              <label className="form-label">Job Type</label>
              <select id="job-input-type" className="form-select">
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Workplace Model</label>
              <select id="job-input-workplace" className="form-select">
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group" style={{ flex: "2" }}>
              <label className="form-label">Job Location / Address *</label>
              <input type="text" id="job-input-location" className="form-control" placeholder="e.g. Dalasanur Sub-station / Kolar APMC Yard" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label">District</label>
              <input type="text" id="job-input-district" className="form-control" defaultValue="Kolar" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Salary / CTC Range *</label>
              <input type="text" id="job-input-salary" className="form-control" placeholder="e.g. ₹25,000 - ₹35,000 / month" required />
            </div>
            <div className="form-group">
              <label className="form-label">Number of Vacancies</label>
              <input type="number" id="job-input-vacancies" className="form-control" min="1" defaultValue="1" />
            </div>
            <div className="form-group">
              <label className="form-label">Experience Requirement</label>
              <input type="text" id="job-input-experience" className="form-control" placeholder="e.g. Freshers Welcome / 1-3 Years" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Education / Qualifications *</label>
            <input type="text" id="job-input-qualification" className="form-control" placeholder="e.g. ITI Electrical, Diploma EEE, B.Com, Any Degree" required />
          </div>

          <div className="form-group">
            <label className="form-label">Job Role &amp; Detailed Description *</label>
            <textarea id="job-input-description" className="form-control" rows="4" placeholder="Comprehensive description of the position, day-to-day role, and requirements..." required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Key Responsibilities</label>
              <textarea id="job-input-responsibilities" className="form-control" rows="3" placeholder="Bullet points of key duties..." />
            </div>
            <div className="form-group">
              <label className="form-label">Required Skills &amp; Benefits</label>
              <textarea id="job-input-requirements" className="form-control" rows="3" placeholder="Technical skills, software tools, allowances, perks..." />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Contact Email</label>
              <input type="email" id="job-input-email" className="form-control" placeholder="hr@company.com" />
            </div>
            <div className="form-group">
              <label className="form-label">Contact Phone</label>
              <input type="tel" id="job-input-phone" className="form-control" placeholder="+91 9845000000" />
            </div>
            <div className="form-group">
              <label className="form-label">Status</label>
              <select id="job-input-status" className="form-select">
                <option value="ACTIVE">ACTIVE</option>
                <option value="CLOSED">CLOSED</option>
              </select>
            </div>
          </div>

          <div className="modal-footer" style={{ marginTop: "18px", paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-job-editor">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-job" style={{ background: "#0284c7", borderColor: "#0284c7" }}>
              <i className="fa-solid fa-check"></i> Save Job Vacancy
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Applicant Dossier & Status Control */}
  <div className="modal-backdrop" id="modal-applicant-dossier">
    <div className="modal-dialog modal-lg" style={{ maxWidth: "720px" }}>
      <div className="modal-header">
        <h3><i className="fa-solid fa-user-tie" style={{ color: "#0284c7" }}></i> Candidate Application Dossier</h3>
        <button className="modal-close" data-close-modal="modal-applicant-dossier"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" id="applicant-dossier-body" style={{ padding: "22px", maxHeight: "80vh", overflowY: "auto" }}>
        {/* Rendered Dynamically */}
      </div>
    </div>
  </div>

  {/* MODAL: Confirmation for Maintenance Mode */}
  <div className="modal-backdrop" id="modal-confirm-maintenance">
    <div className="modal-dialog" style={{ maxWidth: "480px" }}>
      <div className="modal-header">
        <h3 id="modal-confirm-maint-title"><i className="fa-solid fa-triangle-exclamation" style={{ color: "#f59e0b" }}></i> Confirm Maintenance Mode</h3>
        <button className="modal-close" data-close-modal="modal-confirm-maintenance"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ textAlign: "center", padding: "25px 20px" }}>
        <div style={{ width: "64px", height: "64px", borderRadius: "50%", background: "rgba(245,158,11,0.15)", color: "#f59e0b", fontSize: "28px", display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }} id="modal-confirm-maint-icon">
          <i className="fa-solid fa-power-off"></i>
        </div>
        <h4 id="modal-confirm-maint-question" style={{ fontSize: "18px", fontWeight: "800", color: "var(--text-primary)", marginBottom: "10px" }}>
          Are you sure you want to turn ON maintenance mode?
        </h4>
        <p id="modal-confirm-maint-desc" style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "24px" }}>
          When enabled, all visitors to the website will see the "Currently Website & Mobile App Under Development" screen with both official party banners until you disable it.
        </p>
        <div className="modal-footer" style={{ justifyContent: "center", gap: "12px", border: "none", padding: "0" }}>
          <button type="button" className="btn btn-outline" data-close-modal="modal-confirm-maintenance" style={{ padding: "10px 20px" }}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" id="btn-modal-confirm-maint-action" style={{ padding: "10px 24px", fontWeight: "700" }}>
            <i className="fa-solid fa-check"></i> Yes, Turn ON Maintenance Mode
          </button>
        </div>
      </div>
    </div>
  </div>

  {/* MODAL: Candidate Nomination (Paid Members Only) */}
  <div className="modal-backdrop" id="modal-assign-candidate">
    <div className="modal-dialog modal-lg" style={{ maxWidth: "680px" }}>
      <div className="modal-header">
        <h3 id="modal-nominate-header-title"><i className="fa-solid fa-user-tie" style={{ color: "#2563eb" }}></i> Nominate Official PPPI Candidate</h3>
        <button className="modal-close" data-close-modal="modal-assign-candidate"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "24px" }}>
        {/* Constituency Header Banner */}
        <div id="nominate-constituency-banner" style={{ background: "#f1f5f9", borderLeft: "4px solid #2563eb", padding: "14px 18px", borderRadius: "8px", marginBottom: "20px" }}>
          <div style={{ fontSize: "11px", fontWeight: "700", color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.5px" }} id="nominate-banner-sub">Constituency Selection</div>
          <div style={{ fontSize: "17px", fontWeight: "800", color: "#1e293b" }} id="nominate-banner-title">Constituency Details</div>
          <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px" }} id="nominate-banner-district">District &bull; Registered Electors</div>
        </div>

        <form id="form-nominate-candidate">
          <input type="hidden" id="nominate-input-const-id" defaultValue="" />

          {/* Strict Membership Rule Notice */}
          <div style={{ background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.2)", borderRadius: "8px", padding: "12px 16px", marginBottom: "18px", display: "flex", gap: "12px", alignItems: "flex-start" }}>
            <i className="fa-solid fa-shield-halved" style={{ color: "#2563eb", fontSize: "18px", marginTop: "2px" }}></i>
            <div style={{ fontSize: "12px", color: "#334155", lineHeight: "1.5" }}>
              <strong>PPPI Party Constitutional Bylaw:</strong> Only users who have purchased an active membership plan (Diamond, Gold, Silver, Platinum, Bronze) are permitted to conduct elections. Free voter accounts cannot contest.
            </div>
          </div>

          {/* Select Paid Member Dropdown */}
          <div className="form-group" style={{ marginBottom: "18px" }}>
            <label className="form-label" style={{ fontWeight: "700", display: "flex", justifyContent: "space-between" }}>
              <span>Select Paid Party Member to Nominate *</span>
              <span id="nominate-eligible-count" style={{ fontSize: "11px", fontWeight: "normal", color: "#2563eb" }}>12 Eligible Paid Members</span>
            </label>
            <select id="nominate-select-candidate" className="form-select" required style={{ fontWeight: "600", padding: "10px 12px" }}>
              <option value="">-- Choose Eligible Paid Member --</option>
              {/* Dynamically populated */}
            </select>
          </div>

          {/* Selected Candidate Preview Card */}
          <div id="nominate-candidate-preview" style={{ display: "none", background: "#fafafa", border: "1px dashed #cbd5e1", borderRadius: "8px", padding: "14px 16px", marginBottom: "18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <img id="nominate-preview-photo" src="/images/founder.jpg" style={{ width: "52px", height: "52px", borderRadius: "50%", objectFit: "cover", border: "2px solid #2563eb" }} />
              <div>
                <div style={{ fontWeight: "800", fontSize: "15px", color: "#0f172a" }} id="nominate-preview-name">Candidate Name</div>
                <div style={{ fontSize: "12px", color: "#64748b" }} id="nominate-preview-details">Phone · Email</div>
                <div style={{ marginTop: "4px" }} id="nominate-preview-plan-badge">
                  <span className="badge" style={{ background: "#2563eb", color: "white" }}>Diamond Plan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Vision */}
          <div className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Campaign Vision &amp; Constituency Manifesto</label>
            <textarea id="nominate-input-vision" className="form-control" rows="3" placeholder="Key local priorities, water security, youth jobs, health infrastructure..." />
          </div>

          {/* Contesting Bio */}
          <div className="form-group" style={{ marginBottom: "22px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Candidate Contesting Bio</label>
            <textarea id="nominate-input-bio" className="form-control" rows="2" placeholder="Brief political and community service background..." />
          </div>

          <div className="modal-footer" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0 0 0", borderTop: "1px solid #e2e8f0" }}>
            <div>
              <button type="button" className="btn btn-outline" id="btn-nominate-remove-candidate" style={{ color: "#dc2626", borderColor: "#fca5a5", display: "none" }}>
                <i className="fa-solid fa-user-xmark"></i> Remove Candidate
              </button>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button type="button" className="btn btn-outline" data-close-modal="modal-assign-candidate">Cancel</button>
              <button type="submit" className="btn btn-primary" id="btn-save-nomination">
                <i className="fa-solid fa-check"></i> Confirm Nomination
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Create New Election Campaign */}
  <div className="modal-backdrop" id="modal-create-election">
    <div className="modal-dialog modal-lg" style={{ maxWidth: "680px" }}>
      <div className="modal-header">
        <h3><i className="fa-solid fa-plus-circle" style={{ color: "#2563eb" }}></i> Create New Election Campaign</h3>
        <button type="button" className="modal-close" id="btn-close-create-election-modal" data-close-modal="modal-create-election"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "22px" }}>
        <form id="form-create-election">

          {/* STEP 1: Select Election Level / Scope */}
          <div style={{ marginBottom: "18px" }}>
            <label className="form-label" style={{ fontWeight: "700", marginBottom: "8px", display: "block" }}>
              Step 1: Choose Election Scope / Level *
            </label>
            <div className="election-level-selector" id="election-level-selector">
              <div className="election-level-card selected" data-level="ASSEMBLY">
                <span className="election-level-icon">🏛️</span>
                <span className="election-level-title">CM Election</span>
                <span className="election-level-sub">State Legislative Assembly (MLA)</span>
              </div>
              <div className="election-level-card" data-level="PARLIAMENTARY">
                <span className="election-level-icon">🇮🇳</span>
                <span className="election-level-title">PM Election</span>
                <span className="election-level-sub">Indian Lok Sabha (543 MPs)</span>
              </div>
              <div className="election-level-card" data-level="LOCAL_BODY">
                <span className="election-level-icon">🏢</span>
                <span className="election-level-title">Local Body</span>
                <span className="election-level-sub">City Corporation / Municipality</span>
              </div>
            </div>
            {/* Hidden input to store election_type */}
            <input type="hidden" id="election-input-type" defaultValue="ASSEMBLY" />
          </div>

          {/* STEP 2: Conditional Fields based on Election Level */}

          {/* CM Election: State Dropdown */}
          <div id="wrapper-state-select" className="form-group" style={{ marginBottom: "16px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Select State / Union Territory *</label>
            <select id="election-select-state" className="form-select" style={{ fontWeight: "600" }} defaultValue={"Tamil Nadu"}>
              <option value="Tamil Nadu">Tamil Nadu (234 Assembly Constituencies)</option>
              <option value="Karnataka">Karnataka (224 Assembly Constituencies)</option>
              <option value="Maharashtra">Maharashtra (288 Assembly Constituencies)</option>
              <option value="Andhra Pradesh">Andhra Pradesh (175 Assembly Constituencies)</option>
              <option value="Kerala">Kerala (140 Assembly Constituencies)</option>
              <option value="Telangana">Telangana (119 Assembly Constituencies)</option>
              <option value="Uttar Pradesh">Uttar Pradesh (403 Assembly Constituencies)</option>
              <option value="West Bengal">West Bengal (294 Assembly Constituencies)</option>
              <option value="Delhi">Delhi (70 Assembly Constituencies)</option>
              <option value="Bihar">Bihar (243 Assembly Constituencies)</option>
              <option value="Gujarat">Gujarat (182 Assembly Constituencies)</option>
              <option value="Rajasthan">Rajasthan (200 Assembly Constituencies)</option>
              <option value="Punjab">Punjab (117 Assembly Constituencies)</option>
              <option value="Odisha">Odisha (147 Assembly Constituencies)</option>
            </select>
            <input type="hidden" id="election-input-state" defaultValue="Tamil Nadu" />
          </div>

          {/* Local Body: Municipal Details */}
          <div id="wrapper-local-body" style={{ display: "none", marginBottom: "16px" }}>
            <div className="form-row" style={{ display: "flex", gap: "12px" }}>
              <div className="form-group" style={{ flex: "1" }}>
                <label className="form-label" style={{ fontWeight: "700" }}>Local Body State *</label>
                <select id="election-local-body-state" className="form-select">
                  <option value="Uttar Pradesh">Uttar Pradesh</option>
                  <option value="Karnataka">Karnataka</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Andhra Pradesh">Andhra Pradesh</option>
                  <option value="Kerala">Kerala</option>
                  <option value="Telangana">Telangana</option>
                  <option value="West Bengal">West Bengal</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Bihar">Bihar</option>
                  <option value="Gujarat">Gujarat</option>
                  <option value="Rajasthan">Rajasthan</option>
                  <option value="Punjab">Punjab</option>
                  <option value="Odisha">Odisha</option>
                </select>
              </div>
              <div className="form-group" style={{ flex: "1.5" }}>
                <label className="form-label" style={{ fontWeight: "700" }}>Corporation / Municipal Body Name *</label>
                <input type="text" id="election-input-local-body-name" className="form-control" placeholder="e.g. Greater Chennai Corporation (GCC)" />
              </div>
            </div>
          </div>

          {/* Auto-Detection Notice Banner */}
          <div className="election-auto-banner" id="election-auto-banner">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
            <div className="election-auto-banner-text">
              <strong id="banner-auto-title">Auto-Detection Active for Tamil Nadu:</strong>
              <span id="banner-auto-desc">Detected 234 assembly seats across 38 districts with ~250,000 electors each. ECI official code format: <code>TN-[Year]-LA</code>. All 234 constituencies will be automatically created.</span>
            </div>
          </div>

          {/* Auto-Filled & Editable Fields */}
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Election Title *</label>
            <input type="text" id="election-input-title" className="form-control" placeholder="e.g. 2026 Tamil Nadu Legislative Assembly Election (CM Election)" required />
          </div>

          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <label className="form-label" style={{ fontWeight: "700", margin: "0" }}>Official Election Code *</label>
                <span className="badge" style={{ background: "#e0f2fe", color: "#0369a1", fontSize: "10px", padding: "2px 6px" }}>
                  <i className="fa-solid fa-bolt"></i> Auto (ECI Format)
                </span>
              </div>
              <input type="text" id="election-input-code" className="form-control" placeholder="e.g. TN-2026-LA" required style={{ fontFamily: "monospace", fontWeight: "700" }} />
              <span style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                Standard ECI convention: <code>[State]-[Year]-LA</code> or <code>IN-[Year]-LS</code>
              </span>
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Election Year *</label>
              <input type="number" id="election-input-year" className="form-control" defaultValue="2026" required />
            </div>
          </div>

          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Total Seats * (Auto-detected)</label>
              <input type="number" id="election-input-total-seats" className="form-control" defaultValue="234" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Target Majority Seats (Auto-calculated)</label>
              <input type="number" id="election-input-target-seats" className="form-control" defaultValue="118" />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Manifesto Theme / Slogan</label>
            <input type="text" id="election-input-theme" className="form-control" placeholder="e.g. Dravidian Grassroots Renaissance, Free Education &amp; Agrarian Revival" />
          </div>

          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Full Campaign Description</label>
            <textarea id="election-input-desc" className="form-control" rows="3" placeholder="Strategic goals, leadership face, and campaign charter..." />
          </div>

          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" id="btn-cancel-create-election" data-close-modal="modal-create-election">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-new-election">
              <i className="fa-solid fa-plus"></i> Create Election Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Edit Election Campaign Details */}
  <div className="modal-backdrop" id="modal-edit-election">
    <div className="modal-dialog modal-lg" style={{ maxWidth: "650px" }}>
      <div className="modal-header">
        <h3><i className="fa-solid fa-pen-to-square" style={{ color: "#2563eb" }}></i> Edit Election Campaign</h3>
        <button type="button" className="modal-close" id="btn-close-edit-election-modal" data-close-modal="modal-edit-election"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "22px" }}>
        <form id="form-edit-election">
          <input type="hidden" id="edit-election-id" defaultValue="" />
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Election Campaign Title *</label>
            <input type="text" id="edit-election-title" className="form-control" required />
          </div>

          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Official Code *</label>
              <input type="text" id="edit-election-code" className="form-control" required style={{ fontFamily: "monospace", fontWeight: "700" }} />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Election Status *</label>
              <select id="edit-election-status" className="form-select" style={{ fontWeight: "600" }}>
                <option value="UPCOMING">UPCOMING</option>
                <option value="ACTIVE">ACTIVE / ONGOING</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
            </div>
          </div>

          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Total Seats (Read-only)</label>
              <input type="number" id="edit-election-total-seats" className="form-control" readOnly style={{ opacity: "0.8" }} />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Majority Target Seats *</label>
              <input type="number" id="edit-election-target-seats" className="form-control" required />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Manifesto Theme / Campaign Slogan</label>
            <input type="text" id="edit-election-theme" className="form-control" />
          </div>

          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Campaign Description</label>
            <textarea id="edit-election-desc" className="form-control" rows="3" />
          </div>

          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-edit-election">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-edit-election">
              <i className="fa-solid fa-check"></i> Save Campaign Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Edit Constituency Details */}
  <div className="modal-backdrop" id="modal-edit-constituency">
    <div className="modal-dialog" style={{ maxWidth: "500px" }}>
      <div className="modal-header">
        <h3><i className="fa-solid fa-pen-to-square" style={{ color: "#2563eb" }}></i> Edit Constituency Information</h3>
        <button className="modal-close" data-close-modal="modal-edit-constituency"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "20px" }}>
        <form id="form-edit-constituency">
          <input type="hidden" id="edit-const-id" defaultValue="" />
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Constituency Number</label>
            <input type="number" id="edit-const-no" className="form-control" readOnly style={{ background: "#f1f5f9" }} />
          </div>
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Constituency Name *</label>
            <input type="text" id="edit-const-name" className="form-control" required />
          </div>
          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>District *</label>
              <input type="text" id="edit-const-district" className="form-control" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Category</label>
              <select id="edit-const-category" className="form-select">
                <option value="GEN">General (GEN)</option>
                <option value="SC">Scheduled Caste (SC)</option>
                <option value="ST">Scheduled Tribe (ST)</option>
              </select>
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Total Electors / Voters</label>
            <input type="number" id="edit-const-electors" className="form-control" />
          </div>
          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-edit-constituency">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-constituency-edit">
              <i className="fa-solid fa-check"></i> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Add Seller Product */}
  <div className="modal-backdrop" id="modal-add-seller-product">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3><i className="fa-solid fa-cart-plus" style={{ color: "#16a34a" }}></i> Add Product to Marketplace</h3>
        <button className="modal-close" data-close-modal="modal-add-seller-product"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "20px" }}>
        <form id="form-add-seller-product">
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Product Title *</label>
            <input type="text" id="seller-prod-title" className="form-control" placeholder="e.g. Organic Kolar Neelam Mangoes (5kg Box)" required />
          </div>
          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Category *</label>
              <select id="seller-prod-category" className="form-control" required>
                <option value="Agriculture & Organics">Agriculture &amp; Organics</option>
                <option value="Party Merchandise">Party Merchandise</option>
                <option value="Handicrafts & Souvenirs">Handicrafts &amp; Souvenirs</option>
                <option value="Books & Literature">Books &amp; Literature</option>
                <option value="Clothing & Accessories">Clothing &amp; Accessories</option>
                <option value="Khadi & Handloom">Khadi &amp; Handloom</option>
                <option value="General Goods">General Goods</option>
              </select>
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Price (₹) *</label>
              <input type="number" id="seller-prod-price" className="form-control" placeholder="650" min="1" required />
            </div>
          </div>
          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Initial Stock Quantity *</label>
              <input type="number" id="seller-prod-stock" className="form-control" placeholder="25" min="0" required />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Product Image URL</label>
              <input type="url" id="seller-prod-image" className="form-control" placeholder="https://res.cloudinary.com/... or direct image URL" />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: "20px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Description *</label>
            <textarea id="seller-prod-desc" className="form-control" rows="3" placeholder="Describe quality, harvest, specifications, or packaging details..." required />
          </div>
          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-add-seller-product">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-submit-add-product">
              <i className="fa-solid fa-cloud-arrow-up"></i> Publish Product
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: Update Order Status & Courier Tracking */}
  <div className="modal-backdrop" id="modal-update-order-status">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3><i className="fa-solid fa-truck-ramp-box" style={{ color: "#ea580c" }}></i> Update Courier &amp; Order Status</h3>
        <button className="modal-close" data-close-modal="modal-update-order-status"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "20px" }}>
        <form id="form-update-order-status">
          <input type="hidden" id="update-order-id" />
          <div style={{ background: "var(--bg-hover)", padding: "12px 16px", borderRadius: "10px", marginBottom: "16px" }}>
            <div style={{ fontSize: "14px", fontWeight: "700" }} id="update-order-header">Order #ORD-90210041</div>
            <div style={{ fontSize: "12px", color: "var(--text-muted)" }} id="update-order-buyer">Buyer: Mohamed Niyas</div>
          </div>

          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Order Status *</label>
            <select id="update-order-status-select" className="form-control" required>
              <option value="ORDER_ACCEPTED">Order Accepted (Packing Parcel)</option>
              <option value="OUT_OF_STOCK">Temporarily Out of Stock</option>
              <option value="SHIPPED">Shipped (Dispatched to Courier)</option>
              <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
              <option value="DELIVERED">Delivered to Customer</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div className="form-row" style={{ display: "flex", gap: "12px", marginBottom: "14px" }}>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Courier Partner</label>
              <input type="text" id="update-order-courier" className="form-control" placeholder="DTDC / India Post Speed Post" />
            </div>
            <div className="form-group" style={{ flex: "1" }}>
              <label className="form-label" style={{ fontWeight: "700" }}>Tracking / AWB Number</label>
              <input type="text" id="update-order-tracking" className="form-control" placeholder="TRK-982147" />
            </div>
          </div>

          <div className="form-group" id="group-out-of-stock-reason" style={{ display: "none", marginBottom: "16px" }}>
            <label className="form-label" style={{ fontWeight: "700", color: "#ef4444" }}>Out of Stock Reason / Buyer Notice</label>
            <input type="text" id="update-order-stock-reason" className="form-control" placeholder="Batch sold out, expected restock in 3 days..." />
          </div>

          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-update-order-status">Cancel</button>
            <button type="submit" className="btn btn-primary" id="btn-save-order-status">
              <i className="fa-solid fa-check"></i> Update Order Status
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  {/* MODAL: View Customer Delivery Proof Photo */}
  <div className="modal-backdrop" id="modal-view-delivery-proof">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3><i className="fa-solid fa-camera" style={{ color: "#16a34a" }}></i> Customer Delivery Proof Photo</h3>
        <button className="modal-close" data-close-modal="modal-view-delivery-proof"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "20px", textAlign: "center" }}>
        <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "14px" }}>
          Customer verified the received parcel in good condition upon delivery.
        </p>
        <img id="img-delivery-proof-modal" alt="Delivery Proof" style={{ maxWidth: "100%", maxHeight: "400px", borderRadius: "12px", objectFit: "cover", border: "1px solid #e2e8f0" }} />
        <div style={{ marginTop: "12px", fontSize: "12px", color: "#16a34a", fontWeight: "700" }}>
          <i className="fa-solid fa-circle-check"></i> Delivery Verified &amp; Condition Confirmed Good
        </div>
      </div>
    </div>
  </div>

  {/* MODAL: Super Admin Transfer Weekly Payout */}
  <div className="modal-backdrop" id="modal-admin-transfer-payout">
    <div className="modal-dialog">
      <div className="modal-header">
        <h3><i className="fa-solid fa-building-columns" style={{ color: "#10b981" }}></i> Record Weekly Bank Transfer</h3>
        <button className="modal-close" data-close-modal="modal-admin-transfer-payout"><i className="fa-solid fa-xmark"></i></button>
      </div>
      <div className="modal-body" style={{ padding: "20px" }}>
        <form id="form-admin-transfer-payout">
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Transfer Amount (₹) *</label>
            <input type="number" id="payout-transfer-amount" className="form-control" required />
          </div>
          <div className="form-group" style={{ marginBottom: "14px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Bank Transaction UTR / Ref *</label>
            <input type="text" id="payout-transfer-utr" className="form-control" placeholder="e.g. UTR-202610091482" required />
          </div>
          <div className="form-group" style={{ marginBottom: "18px" }}>
            <label className="form-label" style={{ fontWeight: "700" }}>Notes</label>
            <input type="text" id="payout-transfer-notes" className="form-control" placeholder="Weekly earnings payout transfer via NEFT/IMPS" />
          </div>
          <div className="modal-footer" style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button type="button" className="btn btn-outline" data-close-modal="modal-admin-transfer-payout">Cancel</button>
            <button type="submit" className="btn btn-primary">
              <i className="fa-solid fa-paper-plane"></i> Confirm &amp; Mark Transferred
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

    </>
  );
}
