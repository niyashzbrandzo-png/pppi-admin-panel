/* ==========================================================================
   PPPI Admin Portal - API Integration Layer (100% Live Database Sync)
   Target Server: https://api.pppiconnect.com/api
   ========================================================================== */

const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
const isLocal = typeof window !== 'undefined' && !isHttps && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
const LOCAL_API_URL = "http://localhost:5000/api";
const REMOTE_API_URL = "https://api.pppiconnect.com/api";

// Purge any legacy client-side mock/cache entries so admin always reflects live PostgreSQL data
if (typeof window !== 'undefined') {
  const stored = localStorage.getItem('pppi_api_url');
  if (isHttps && stored && stored.includes('localhost')) {
    localStorage.removeItem('pppi_api_url');
  }
  [
    'pppi_newsletters_data',
    'pppi_maintenance_settings',
    'pppi_admin_publicities_cache',
    'pppi_admin_complaints_cache',
    'pppi_local_jobs',
    'pppi_local_applications',
  ].forEach((k) => {
    try { localStorage.removeItem(k); } catch (_) {}
  });
}

const DEFAULT_API_URL = isLocal ? LOCAL_API_URL : REMOTE_API_URL;
let storedApiUrl = typeof window !== 'undefined' ? localStorage.getItem('pppi_api_url') : null;
let API_BASE_URL = isHttps ? REMOTE_API_URL : (storedApiUrl || DEFAULT_API_URL);

export function getApiBaseUrl() {
  return API_BASE_URL;
}

export function setApiBaseUrl(url) {
  if (isHttps && url.startsWith('http:')) {
    console.warn('Blocked setting insecure HTTP URL on HTTPS admin panel:', url);
    return;
  }
  API_BASE_URL = url;
  if (typeof window !== 'undefined') {
    localStorage.setItem('pppi_api_url', url);
  }
}

/* ==========================================================================
   Admin Authentication Layer
   ========================================================================== */
export function isTokenExpired(token) {
  if (!token || typeof token !== 'string') return true;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const payload = JSON.parse(atob(padded));
    if (!payload || typeof payload.exp !== 'number') return false;
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
}

export function getAdminToken() {
  if (typeof window === 'undefined') return null;
  const token = localStorage.getItem('pppi_admin_token') || sessionStorage.getItem('pppi_admin_token') || null;
  if (token && isTokenExpired(token)) {
    apiLogoutAdmin();
    return null;
  }
  return token;
}

export async function apiLoginAdmin(phone, password, rememberMe = false) {
  let targetUrl = API_BASE_URL;

  const tryFetch = async (baseUrl) => {
    return await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        phone: String(phone).trim(),
        password: String(password).trim(),
        client_type: 'admin',
        remember_me: Boolean(rememberMe)
      })
    });
  };

  let res;
  try {
    res = await tryFetch(targetUrl);
  } catch (err) {
    if (!isHttps && targetUrl === LOCAL_API_URL) {
      console.warn(`Local API URL failed, trying remote: ${REMOTE_API_URL}`);
      try {
        res = await tryFetch(REMOTE_API_URL);
        setApiBaseUrl(REMOTE_API_URL);
      } catch (fallbackErr) {
        throw new Error(`Unable to connect to backend server at ${REMOTE_API_URL}.`);
      }
    } else {
      throw new Error(`Unable to connect to live backend server at ${targetUrl}. Please verify network connection or server status.`);
    }
  }

  const data = await res.json();

  if (!res.ok || data.status !== 200) {
    throw new Error(data.message || 'Login failed. Invalid admin credentials.');
  }

  const token = data.data?.token;
  if (!token) {
    throw new Error('Invalid authentication response from server.');
  }

  localStorage.setItem('pppi_admin_token', token);
  localStorage.setItem('pppi_admin_user', JSON.stringify(data.data.user));
  sessionStorage.setItem('pppi_admin_token', token);
  sessionStorage.setItem('pppi_admin_user', JSON.stringify(data.data.user));

  return data;
}

export function apiLogoutAdmin() {
  localStorage.removeItem('pppi_admin_token');
  localStorage.removeItem('pppi_admin_user');
  sessionStorage.removeItem('pppi_admin_token');
  sessionStorage.removeItem('pppi_admin_user');
}

/* Helper HTTP Request wrapper */
async function request(endpoint, options = {}) {
  const token = getAdminToken();
  const { headers: optHeaders, ...restOptions } = options;
  const reqHeaders = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    ...(optHeaders || {})
  };

  const urlsToTry = [API_BASE_URL];
  if (!urlsToTry.includes(REMOTE_API_URL)) {
    urlsToTry.push(REMOTE_API_URL);
  }

  let lastError = null;
  for (const base of urlsToTry) {
    try {
      const res = await fetch(`${base}${endpoint}`, {
        headers: reqHeaders,
        ...restOptions
      });
      if (res.ok) {
        return await res.json();
      }
      const errorJson = await res.json().catch(() => null);
      if (res.status === 401 && !String(endpoint).startsWith('/auth/login')) {
        apiLogoutAdmin();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('pppi-admin-session-expired', {
            detail: { message: errorJson?.message || 'Invalid token or session expired. Please sign in again.' }
          }));
        }
      }
      if (errorJson) return errorJson;
      return { status: res.status, success: false, message: `Server returned status ${res.status}` };
    } catch (err) {
      lastError = err;
    }
  }

  console.warn(`[API Call Failed: ${endpoint}]`, lastError);
  return null;
}

function assertApiSuccess(res, fallbackMsg) {
  if (!res) {
    throw new Error(fallbackMsg || 'Unable to reach backend server.');
  }
  if ((res.status && res.status >= 400) || res.success === false) {
    throw new Error(res.message || fallbackMsg || 'Request failed on server.');
  }
  return res;
}

export async function apiVerifyAdminSession() {
  const token = getAdminToken();
  if (!token) {
    return { valid: false, expired: true, message: 'Your admin session has expired. Please sign in again.' };
  }
  const res = await request('/users/profile');
  if (res && res.status === 401) {
    return { valid: false, expired: true, message: res.message || 'Invalid token or session expired' };
  }
  if (res && res.status === 200 && res.data) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('pppi_admin_user', JSON.stringify(res.data));
        sessionStorage.setItem('pppi_admin_user', JSON.stringify(res.data));
      } catch (e) {}
    }
    return { valid: true, user: res.data };
  }
  return { valid: true };
}

/* 1. USERS API */
export async function apiGetUsers() {
  const data = await request('/users');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiUpdateUser(userId, updateData) {
  const res = await request(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(updateData)
  });
  assertApiSuccess(res, 'Failed to update user');
  return res.data;
}

export async function apiDeleteUser(userId) {
  const res = await request(`/users/${userId}`, { method: 'DELETE' });
  assertApiSuccess(res, 'Failed to delete user');
  return true;
}

/* 2. POSTS API */
export async function apiGetPosts() {
  const data = await request('/posts');
  if (data && data.data) {
    if (Array.isArray(data.data.posts)) {
      return data.data.posts;
    }
    if (Array.isArray(data.data)) {
      return data.data;
    }
  }
  return [];
}

export async function apiDeletePost(postId) {
  const res = await request(`/posts/${postId}`, { method: 'DELETE' });
  assertApiSuccess(res, 'Failed to delete post');
  return true;
}

/* 3. PLANS API */
export async function apiGetPlans() {
  const data = await request('/plans');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiCreatePlan(planData) {
  const res = await request('/plans', {
    method: 'POST',
    body: JSON.stringify({
      plan_name: planData.plan_name,
      price: Number(planData.price),
      is_popular: planData.is_popular === 'true' || planData.is_popular === true,
      benefits: typeof planData.benefits === 'string'
        ? planData.benefits.split(',').map(b => b.trim()).filter(Boolean)
        : (planData.benefits || [])
    })
  });
  return assertApiSuccess(res, 'Failed to create plan');
}

export async function apiUpdatePlan(id, planData) {
  const res = await request(`/plans/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      plan_name: planData.plan_name,
      price: Number(planData.price),
      is_popular: planData.is_popular === 'true' || planData.is_popular === true,
      benefits: typeof planData.benefits === 'string'
        ? planData.benefits.split(',').map(b => b.trim()).filter(Boolean)
        : (planData.benefits || [])
    })
  });
  return assertApiSuccess(res, 'Failed to update plan');
}

export async function apiDeletePlan(id) {
  const res = await request(`/plans/${id}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete plan');
}

/* 4. EVENTS API */
export async function apiGetEvents() {
  const data = await request('/events');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiGetEventRegistrations(eventId) {
  try {
    const data = await request(`/events/${eventId}/registrations`);
    if (data) {
      if (Array.isArray(data.data)) return data.data;
      if (data.data && Array.isArray(data.data.registrations)) return data.data.registrations;
      if (Array.isArray(data.registrations)) return data.registrations;
      if (Array.isArray(data)) return data;
    }
  } catch (e) {
    console.warn('apiGetEventRegistrations error:', e);
  }
  return [];
}

export async function apiCreateEvent(eventData) {
  const res = await request('/events', {
    method: 'POST',
    body: JSON.stringify({
      title: eventData.title,
      description: eventData.description,
      date: eventData.date,
      time: eventData.time,
      venue: eventData.venue,
      banner_image: eventData.banner || eventData.banner_image || '',
      organizer: eventData.organizer || 'PPPI Headquarters'
    })
  });
  assertApiSuccess(res, 'Failed to create event');
  return res.data;
}

export async function apiDeleteEvent(eventId) {
  const res = await request(`/events/${eventId}`, { method: 'DELETE' });
  assertApiSuccess(res, 'Failed to delete event');
  return true;
}

/* 5. FUNDS & DONATIONS MODULE */
export async function apiGetFunds() {
  const data = await request('/funds');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiCreateFund(fundData) {
  const res = await request('/funds', {
    method: 'POST',
    body: JSON.stringify(fundData)
  });
  return assertApiSuccess(res, 'Failed to create fund');
}

export async function apiUpdateFund(id, fundData) {
  const res = await request(`/funds/${id}`, {
    method: 'PUT',
    body: JSON.stringify(fundData)
  });
  return assertApiSuccess(res, 'Failed to update fund');
}

export async function apiDeleteFund(id) {
  const res = await request(`/funds/${id}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete fund');
}

export async function apiGetDonations() {
  const txns = [];

  // 1. Fetch real platform transactions (Membership fees & payments)
  try {
    const txnData = await request('/payments/admin-transactions');
    if (txnData && Array.isArray(txnData.data)) {
      txnData.data.forEach(d => {
        txns.push({
          id: d.transaction_id || `TXN_${d.id}`,
          donor: d.user ? d.user.name : 'Party Member',
          donorPhone: d.user?.phone || 'N/A',
          donorEmail: d.user?.email || 'N/A',
          fund: d.fund_category || (d.type === 'MEMBERSHIP' ? 'Membership Fee' : 'General Donation'),
          amount: Number(d.amount),
          method: d.razorpay_payment_id ? `Razorpay (${d.razorpay_payment_id})` : 'Razorpay Gateway',
          orderId: d.razorpay_order_id || 'N/A',
          paymentId: d.razorpay_payment_id || 'N/A',
          status: d.status,
          date: d.created_at ? new Date(d.created_at).toLocaleString() : '—'
        });
      });
    }
  } catch (err) {
    console.warn('apiGetDonations transaction fetch warning:', err);
  }

  // 2. Also fetch from /donations
  try {
    const data = await request('/donations');
    if (data && Array.isArray(data.data)) {
      data.data.forEach(d => {
        txns.push({
          id: d.donation_id || `DON_${d.id}`,
          donor: d.user ? d.user.name : 'Party Supporter',
          donorPhone: d.user?.phone || 'N/A',
          donorEmail: d.user?.email || 'N/A',
          fund: d.fund?.title || 'General Fund',
          amount: Number(d.amount),
          method: d.razorpay_payment_id ? `Razorpay (${d.razorpay_payment_id})` : 'Razorpay Gateway',
          orderId: d.razorpay_order_id || 'N/A',
          paymentId: d.razorpay_payment_id || 'N/A',
          status: d.status,
          date: d.created_at ? new Date(d.created_at).toLocaleString() : '—'
        });
      });
    }
  } catch (_) {}

  return txns;
}

/* 6. LIVE STREAMS MODULE */
export async function apiGetLiveStreams() {
  const data = await request('/live-streams');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiGetActiveLiveStreams() {
  const data = await request('/live-streams/active');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiStartLiveStream({ title, description }) {
  const data = await request('/live-streams/start', {
    method: 'POST',
    body: JSON.stringify({ title, description }),
  });
  assertApiSuccess(data, 'Unable to start live stream on server.');
  return data.data;
}

export async function apiCreateAdminLiveHandoff({ title, description }) {
  const data = await request('/live-streams/admin-handoff', {
    method: 'POST',
    body: JSON.stringify({ title, description }),
  });
  assertApiSuccess(data, 'Unable to create Admin Mobile Screen Present session.');
  return data.data;
}

export async function apiGetZegoToken({ live_id, user_id, role = 'host' }) {
  const qs = new URLSearchParams({
    live_id: String(live_id || ''),
    user_id: String(user_id || ''),
    role: String(role || 'host'),
  }).toString();
  const data = await request(`/live-streams/token?${qs}`);
  if (!data || !data.data || !data.data.token) {
    throw new Error(data?.message || 'Unable to obtain ZEGOCLOUD token from server.');
  }
  return data.data;
}

export async function apiEndLiveStream(streamId) {
  const data = await request(`/live-streams/${streamId}/end`, {
    method: 'POST',
  });
  return assertApiSuccess(data, 'Unable to end live stream.');
}

/* 7. PUSH NOTIFICATIONS MODULE */
export async function apiSendNotification(notificationData) {
  const res = await request('/notifications/broadcast', {
    method: 'POST',
    body: JSON.stringify(notificationData)
  });
  return assertApiSuccess(res, 'Failed to broadcast notification');
}

export async function apiGetNotifications() {
  const data = await request('/notifications/all');

  if (data && data.data) {
    const rawList = Array.isArray(data.data.notifications) ? data.data.notifications : (Array.isArray(data.data) ? data.data : []);
    const unreadCount = typeof data.data.unreadCount === 'number' ? data.data.unreadCount : rawList.filter(n => !n.is_read).length;

    const list = rawList.map(n => ({
      id: n.id,
      title: n.title,
      message: n.body,
      target: n.type || 'BROADCAST',
      is_read: n.is_read !== undefined ? Boolean(n.is_read) : false,
      recipient: n.user ? n.user.name : (n.user_id ? `User #${n.user_id}` : 'All Members'),
      created_at: n.created_at ? new Date(n.created_at).toLocaleString() : '—'
    }));

    return { notifications: list, unreadCount };
  }

  return { notifications: [], unreadCount: 0 };
}

export async function apiToggleNotificationRead(id) {
  const res = await request(`/notifications/${id}/toggle-read`, { method: 'PATCH' });
  return assertApiSuccess(res, 'Failed to update notification status');
}

export async function apiMarkAllNotificationsRead() {
  const res = await request('/notifications/admin-read-all', { method: 'PATCH' });
  return assertApiSuccess(res, 'Failed to mark notifications as read');
}

export async function apiDeleteNotification(id) {
  const res = await request(`/notifications/${id}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete notification');
}

/* 8. WEBSITE ENQUIRIES & JOIN APPLICATIONS MODULE */
export async function apiGetEnquiries() {
  const data = await request('/enquiries');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiDeleteEnquiry(id) {
  const res = await request(`/enquiries/${id}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete enquiry');
}

export async function apiGetJoinRequests() {
  const data = await request('/enquiries/join-requests');
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiDeleteJoinRequest(id) {
  const res = await request(`/enquiries/join-requests/${id}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete join request');
}

/* 9. CLOUDINARY FILE UPLOAD API */
export async function apiUploadMediaFile(fileOrDataUrl, folder = 'pppi_uploads') {
  const token = getAdminToken();
  const urlsToTry = [API_BASE_URL];
  if (!urlsToTry.includes(REMOTE_API_URL)) {
    urlsToTry.push(REMOTE_API_URL);
  }

  let lastError = null;
  for (const base of urlsToTry) {
    try {
      let res;
      if (typeof fileOrDataUrl === 'string') {
        if (fileOrDataUrl.startsWith('http://') || fileOrDataUrl.startsWith('https://')) {
          return fileOrDataUrl;
        }
        res = await fetch(`${base}/upload`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: JSON.stringify({ dataUrl: fileOrDataUrl, folder })
        });
      } else {
        const formData = new FormData();
        formData.append('file', fileOrDataUrl);
        formData.append('folder', folder);

        res = await fetch(`${base}/upload`, {
          method: 'POST',
          headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
          },
          body: formData
        });
      }

      if (res.ok) {
        const data = await res.json();
        const url = data.data?.url || data.url || data.data?.secure_url;
        if (url) return url;
      } else {
        const data = await res.json().catch(() => ({}));
        lastError = new Error(data.message || `Upload failed with status ${res.status}`);
      }
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error('File upload to Cloudinary failed.');
}

/* 10. MANIFESTO CMS API */
export function getAuthHeaders() {
  const token = getAdminToken();
  return {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
}

export async function apiGetManifesto() {
  const data = await request('/manifesto');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiCreateManifesto(payload) {
  const data = await request('/manifesto', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to create manifesto topic');
  return data.data;
}

export async function apiDeleteManifesto(id) {
  const data = await request(`/manifesto/${id}`, { method: 'DELETE' });
  return assertApiSuccess(data, 'Failed to delete manifesto topic');
}

/* 11. GALLERY CMS API */
export async function apiGetGallery() {
  const data = await request('/gallery');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiCreateGallery(payload) {
  const data = await request('/gallery', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to create gallery item');
  return data.data;
}

export async function apiDeleteGallery(id) {
  const data = await request(`/gallery/${id}`, { method: 'DELETE' });
  return assertApiSuccess(data, 'Failed to delete gallery item');
}

/* 12. SYSTEM SETTINGS & MAINTENANCE API */
export async function apiGetSettings() {
  const data = await request('/settings');
  if (data && data.data) {
    return data.data;
  }
  return {
    maintenance_mode: false,
    maintenance_message: '',
    maintenance_subtext: '',
    contact_helpline: '+91 7259798393',
    contact_email: 'bpasha46@gmail.com'
  };
}

export async function apiToggleMaintenance(maintenanceMode, customMessage, customSubtext) {
  const payload = {
    maintenance_mode: Boolean(maintenanceMode),
    maintenance_message: customMessage || 'Currently Website & Mobile App Under Development',
    maintenance_subtext: customSubtext || ''
  };
  const data = await request('/settings/maintenance', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to update maintenance settings');
  return data.data;
}

export async function apiUpdateSettings(payload) {
  const data = await request('/settings', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to save system settings');
  return data.data;
}

/* 13. NEWSLETTER & FOUNDER PRESS MEET API */
export async function apiGetNewsletters() {
  const data = await request('/newsletters');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiCreateNewsletter(payload) {
  const data = await request('/newsletters', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to publish news letter to live database.');
  return data.data;
}

export async function apiUpdateNewsletter(id, payload) {
  const data = await request(`/newsletters/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to update news letter in live database.');
  return data.data;
}

export async function apiDeleteNewsletter(id) {
  const data = await request(`/newsletters/${id}`, { method: 'DELETE' });
  return assertApiSuccess(data, 'Failed to delete news letter');
}

/* 14. PUBLICITIES & POSTERS API */
export async function apiGetPublicities() {
  const data = await request('/publicities');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiCreatePublicity(payload) {
  const data = await request('/publicities', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to create publicity asset');
  return data.data;
}

export async function apiDeletePublicity(id) {
  const data = await request(`/publicities/${id}`, { method: 'DELETE' });
  assertApiSuccess(data, 'Failed to delete publicity asset');
  return { success: true, id };
}

/* 15. PUBLIC COMPLAINTS & GRIEVANCE CELL API */
export async function apiGetComplaints() {
  const data = await request('/complaints');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiGetComplaintById(id) {
  const data = await request(`/complaints/${id}`);
  return (data && data.data) ? data.data : null;
}

export async function apiUpdateComplaint(id, payload) {
  const data = await request(`/complaints/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to update complaint status');
  return data.data;
}

export async function apiDeleteComplaint(id) {
  const data = await request(`/complaints/${id}`, { method: 'DELETE' });
  assertApiSuccess(data, 'Failed to delete complaint');
  return { success: true, id };
}

/* 16. JOBS & EMPLOYMENT RECRUITMENT API LAYER */
export async function apiGetJobs(params = {}) {
  const query = new URLSearchParams(params).toString();
  const data = await request(`/jobs${query ? `?${query}` : ''}`);
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiGetJobById(id) {
  const data = await request(`/jobs/${id}`);
  return (data && data.data) ? data.data : null;
}

export async function apiCreateJob(payload) {
  const data = await request('/jobs', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to create job vacancy');
  return data.data;
}

export async function apiUpdateJob(id, payload) {
  const data = await request(`/jobs/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to update job vacancy');
  return data.data;
}

export async function apiDeleteJob(id) {
  const data = await request(`/jobs/${id}`, { method: 'DELETE' });
  assertApiSuccess(data, 'Failed to delete job vacancy');
  return { success: true, id };
}

export async function apiGetJobApplications(params = {}) {
  const query = new URLSearchParams(params).toString();
  const data = await request(`/jobs/applications${query ? `?${query}` : ''}`);
  if (data && Array.isArray(data.data)) {
    return data.data;
  }
  return [];
}

export async function apiUpdateJobApplication(id, payload) {
  const data = await request(`/jobs/applications/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(data, 'Failed to update application');
  return data.data;
}

/* 17. AGRICULTURE & FARMERS COMMUNITY FORUM APIs */
export async function apiGetAgriQuestions() {
  const data = await request('/agriculture/questions');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiDeleteAgriQuestion(questionId) {
  const res = await request(`/agriculture/questions/${questionId}`, { method: 'DELETE' });
  return Boolean(res && res.status === 200);
}

export async function apiDeleteAgriAnswer(answerId) {
  const res = await request(`/agriculture/answers/${answerId}`, { method: 'DELETE' });
  return Boolean(res && res.status === 200);
}

/* 18. LAW & JUDICIARY APIs */
export async function apiGetLegalCases() {
  const data = await request('/law/cases');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiUpdateLegalCase(caseId, payload) {
  const res = await request(`/law/cases/${caseId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiDeleteLegalCase(caseId) {
  const res = await request(`/law/cases/${caseId}`, { method: 'DELETE' });
  return Boolean(res && res.status === 200);
}

/* 19. MARRIAGES SUPPORT & SOCIAL HARMONY APIs */
export async function apiGetMarriageApplications() {
  const data = await request('/marriages/applications');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiUpdateMarriageApplication(appId, payload) {
  const res = await request(`/marriages/applications/${appId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiDeleteMarriageApplication(appId) {
  const res = await request(`/marriages/applications/${appId}`, { method: 'DELETE' });
  return Boolean(res && res.status === 200);
}

/* 20. RAPID EMERGENCY RESPONSE & PETITION APIs */
export async function apiGetEmergencyAlerts() {
  const data = await request('/emergencies/alerts');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiGetEmergencyPoll() {
  return await request('/emergencies/poll');
}

export async function apiUpdateEmergencyAlert(alertId, payload) {
  const res = await request(`/emergencies/alerts/${alertId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiFileEmergencyPetition(alertId, payload) {
  const res = await request(`/emergencies/alerts/${alertId}/petition`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiDeleteEmergencyAlert(alertId) {
  const res = await request(`/emergencies/alerts/${alertId}`, { method: 'DELETE' });
  return Boolean(res && res.status === 200);
}

/* 21. ELECTIONS & CONSTITUENCIES APIs */
export async function apiGetElections() {
  const data = await request('/elections');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

export async function apiCreateElection(payload) {
  const res = await request('/elections', {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(res, 'Failed to create election');
  return res.data || res;
}

export async function apiUpdateElection(electionId, payload) {
  const res = await request(`/elections/${electionId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(res, 'Failed to update election');
  return true;
}

export async function apiDeleteElection(electionId) {
  const res = await request(`/elections/${electionId}`, { method: 'DELETE' });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiGetConstituencies(params = {}) {
  const qs = new URLSearchParams();
  if (params.election_id) qs.append('election_id', params.election_id);
  if (params.state && params.state !== 'ALL') qs.append('state', params.state);
  if (params.district && params.district !== 'ALL') qs.append('district', params.district);
  if (params.category && params.category !== 'ALL') qs.append('category', params.category);
  if (params.status && params.status !== 'ALL') qs.append('status', params.status);
  if (params.search) qs.append('search', params.search);
  const query = qs.toString() ? `?${qs.toString()}` : '';
  const data = await request(`/elections/constituencies${query}`);
  return data || { success: false, data: [], districts: [], states: [] };
}

export async function apiAssignCandidate(constituencyId, payload) {
  const res = await request(`/elections/constituencies/${constituencyId}/candidate`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return assertApiSuccess(res, 'Failed to assign candidate');
}

export async function apiRemoveCandidate(constituencyId) {
  const res = await request(`/elections/constituencies/${constituencyId}/candidate`, { method: 'DELETE' });
  return Boolean(res && (res.status === 200 || res.success));
}

export async function apiUpdateConstituency(constituencyId, payload) {
  const res = await request(`/elections/constituencies/${constituencyId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload)
  });
  assertApiSuccess(res, 'Failed to update constituency');
  return true;
}

export async function apiGetEligibleCandidates() {
  const data = await request('/elections/candidates/eligible-users');
  return (data && Array.isArray(data.data)) ? data.data : [];
}

/* 22. MARKETPLACE & SELLER PORTAL API */
export async function apiGetSellerDashboard(sellerId) {
  const query = sellerId ? `?seller_id=${sellerId}` : '';
  const res = await request(`/marketplace/seller/dashboard${query}`);
  return res?.data || null;
}

export async function apiGetSellerProducts(sellerId) {
  const query = sellerId ? `?seller_id=${sellerId}` : '';
  const res = await request(`/marketplace/seller/products${query}`);
  return Array.isArray(res?.data) ? res.data : [];
}

export async function apiGetSellerOrders(sellerId) {
  const query = sellerId ? `?seller_id=${sellerId}` : '';
  const res = await request(`/marketplace/seller/orders${query}`);
  return Array.isArray(res?.data) ? res.data : [];
}

export async function apiUpdateOrderStatus(orderId, payload) {
  const res = await request(`/marketplace/seller/orders/${orderId}/status`, {
    method: 'PUT',
    body: JSON.stringify(payload)
  });
  return assertApiSuccess(res, 'Failed to update order status');
}

export async function apiCreateSellerProduct(productData) {
  const res = await request('/marketplace/products', {
    method: 'POST',
    body: JSON.stringify(productData)
  });
  assertApiSuccess(res, 'Failed to create marketplace product');
  return res.data;
}

export async function apiUpdateProductStock(productId, stockQuantity, status) {
  const res = await request(`/marketplace/products/${productId}`, {
    method: 'PUT',
    body: JSON.stringify({
      stock_quantity: stockQuantity,
      status: status || (stockQuantity > 0 ? 'IN_STOCK' : 'OUT_OF_STOCK')
    })
  });
  assertApiSuccess(res, 'Failed to update product stock');
  return res.data;
}

export async function apiDeleteSellerProduct(productId) {
  const res = await request(`/marketplace/products/${productId}`, { method: 'DELETE' });
  return assertApiSuccess(res, 'Failed to delete marketplace product');
}

export async function apiGetSellerPayouts(sellerId) {
  const query = sellerId ? `?seller_id=${sellerId}` : '';
  const res = await request(`/marketplace/seller/payouts${query}`);
  return res?.data || null;
}

export async function apiAdminTransferPayout(sellerId, payload) {
  const res = await request(`/marketplace/admin/payouts/${sellerId}/transfer`, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return assertApiSuccess(res, 'Failed to record payout transfer');
}
