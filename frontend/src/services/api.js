const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : '',
  };
};

// Generic API call function
const apiCall = async (endpoint, options = {}) => {
  try {
    const config = {
      headers: getAuthHeaders(),
      ...options,
    };

    // Add body if provided
    if (options.body) {
      config.body = JSON.stringify(options.body);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Auth API calls - UPDATED to use email field
export const authAPI = {
  login: (credentials) => 
    apiCall('/auth/login', {
      method: 'POST',
      body: {
        email: credentials.email, // Use email instead of username
        password: credentials.password
      },
    }),

  register: (userData) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: userData,
    }),

  getProfile: () => apiCall('/auth/profile'),
};

// Reports API - NEW: Added for report submission
export const reportAPI = {
  submitReport: (reportData) =>
    apiCall('/reports', {
      method: 'POST',
      body: reportData,
    }),

  getReports: () => apiCall('/reports'),

  getReport: (id) => apiCall(`/reports/${id}`),
};

// Lecturer API calls - UPDATED to match your backend routes
export const lecturerAPI = {
  submitReport: (reportData) =>
    apiCall('/reports', { // Changed to match your backend
      method: 'POST',
      body: reportData,
    }),

  getReports: (searchParams = {}) => {
    const params = new URLSearchParams(searchParams).toString();
    return apiCall(`/reports?${params}`); // Changed to match your backend
  },

  getMonitoring: () => apiCall('/lecturer/monitoring'),

  getClasses: () => apiCall('/lecturer/classes'),
};

// Student API calls
export const studentAPI = {
  getMonitoring: () => apiCall('/student/monitoring'),
};

// PRL API calls
export const prlAPI = {
  getCourses: () => apiCall('/prl/courses'),
  getReports: () => apiCall('/prl/reports'),
};

// PL API calls
export const plAPI = {
  getCourses: () => apiCall('/pl/courses'),
  getReports: () => apiCall('/pl/reports'),
};

// General API calls - ADDED test-db endpoint
export const generalAPI = {
  health: () => apiCall('/health'),
  testDb: () => apiCall('/test-db'), // NEW: Added database test
  demoReports: () => apiCall('/demo/reports'),
  searchReports: (query) => apiCall(`/reports/search?q=${encodeURIComponent(query)}`),
};

export default apiCall;