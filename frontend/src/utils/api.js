// Use the Render backend URL in production, or localhost for development
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = {
  // Helper for requests
  async request(endpoint, options = {}) {
    const isFormData = options.body instanceof FormData;
    const token = localStorage.getItem('token');

    const headers = {
      // Only set JSON content-type for non-FormData bodies.
      // For FormData, the browser sets the correct multipart boundary itself.
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const config = {
      ...options,
      headers,
    };

    try {
      const response = await fetch(`${API_URL}${endpoint}`, config);

      // Parse the body defensively — a proxy/host error (e.g. a cold-start
      // 502 from Render) can return an HTML page instead of JSON, which
      // would otherwise surface as a confusing "Unexpected token" error.
      let data;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      // If we sent a token and the server rejected it as unauthorized, the
      // session is stale/expired. Clear it and send the user back to login
      // instead of leaving every admin page silently broken.
      if (response.status === 401 && token) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }

      if (!response.ok) {
        throw new Error((data && data.error) || `Request failed (${response.status})`);
      }

      return data;
    } catch (error) {
      console.error(`API Error on ${endpoint}:`, error);
      throw error;
    }
  },

  // Auth endpoints
  async enroll(email, password, full_name) {
    return this.request('/auth/enroll', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name, role: 'user' })
    });
  },

  async enrollAdmin(email, password, full_name) {
    return this.request('/auth/enroll', {
      method: 'POST',
      body: JSON.stringify({ email, password, full_name, role: 'admin' })
    });
  },

  async login(email, password) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  },

  // Now takes a real File object and sends it as multipart/form-data —
  async uploadBanner(file, token) {
    const formData = new FormData();

    formData.append('file', file);

    return this.request('/parties/upload-banner', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });
  },

  // Parties endpoints
  async getParties() {
    return this.request('/parties', {
      method: 'GET'
    });
  },

  async createParty(partyData, token) {
    return this.request('/parties', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(partyData)
    });
  },

  async updateParty(id, partyData, token) {
    return this.request(`/parties/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(partyData)
    });
  },

  async deleteParty(id, token) {
    return this.request(`/parties/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },

  async reserve(reservationData) {
    return this.request('/parties/reserve', {
      method: 'POST',
      body: JSON.stringify(reservationData)
    });
  },

  // Popup endpoints
  async getActivePopups() {
    return this.request('/popups/active', {
      method: 'GET'
    });
  },

  async getPopups(token) {
    return this.request('/popups', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },

  async uploadPopupMedia(file, token) {
    const formData = new FormData();
    formData.append('file', file);

    return this.request('/popups/upload-media', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: formData
    });
  },

  async createPopup(popupData, token) {
    return this.request('/popups', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(popupData)
    });
  },

  async updatePopup(id, popupData, token) {
    return this.request(`/popups/${id}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(popupData)
    });
  },

  async deletePopup(id, token) {
    return this.request(`/popups/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
  },

  async getDashboardStats() {
    return this.request('/admin/stats', {
      method: 'GET'
    });
  },

  async getReservations() {
    return this.request('/admin/reservations', {
      method: 'GET'
    });
  },

  // Password reset endpoints
  async requestPasswordReset(email) {
    return this.request('/auth/request-password-reset', {
      method: 'POST',
      body: JSON.stringify({ email })
    });
  },

  async completePasswordReset(email, code, newPassword) {
    return this.request('/auth/complete-password-reset', {
      method: 'POST',
      body: JSON.stringify({ email, code, newPassword })
    });
  }
};