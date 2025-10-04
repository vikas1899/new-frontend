const API_BASE_URL = 'http://localhost:8000/api';

class APIClient {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  getToken() {
    const tokens = localStorage.getItem('tokens');
    return tokens ? JSON.parse(tokens).access : null;
  }

  async request(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      ...options.headers,
    };

    if (token && !options.skipAuth) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    if (!(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json';
    }

    const response = await fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Request failed' }));
      throw error;
    }

    return response.json();
  }

  // Auth endpoints
  async register(data) {
    return this.request('/auth/register/', {
      method: 'POST',
      body: JSON.stringify(data),
      skipAuth: true,
    });
  }

  async login(email, password) {
    return this.request('/auth/login/', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      skipAuth: true,
    });
  }

  async getProfile() {
    return this.request('/auth/profile/');
  }

  // Exam endpoints
  async getExams() {
    return this.request('/exams/');
  }

  async getExam(id) {
    return this.request(`/exams/${id}/`);
  }

  async createExam(formData) {
    const token = this.getToken();
    const response = await fetch(`${this.baseURL}/exams/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw error;
    }

    return response.json();
  }

  async updateExam(id, data) {
    return this.request(`/exams/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteExam(id) {
    const token = this.getToken();
    const response = await fetch(`${this.baseURL}/exams/${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete exam');
    }
  }

  async getExamAttempts(examId) {
    return this.request(`/exams/${examId}/attempts/`);
  }

  // Student endpoints
  async getExamByLink(examLink) {
    return this.request(`/students/exam/${examLink}/`, { skipAuth: true });
  }

  async submitCompatibilityCheck(data) {
    return this.request('/students/compatibility-checks/', {
      method: 'POST',
      body: JSON.stringify(data),
      skipAuth: true,
    });
  }

  async getCompatibilityChecks(examLink, studentId) {
    return this.request(
      `/students/compatibility-checks/?exam_link=${examLink}&student_identifier=${studentId}`,
      { skipAuth: true }
    );
  }

  async launchExam(examLink, studentId) {
    return this.request('/students/launch-exam/', {
      method: 'POST',
      body: JSON.stringify({
        exam_link: examLink,
        student_identifier: studentId,
      }),
      skipAuth: true,
    });
  }

  getSebConfigUrl(examLink, studentId) {
    return `${this.baseURL}/students/seb-config/${examLink}/?student=${studentId}`;
  }
}

export default new APIClient();