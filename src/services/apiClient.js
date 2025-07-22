import axios from 'axios';

// NetSuite API Configuration
const NETSUITE_API_URL = 'https://8019768.extforms.netsuite.com/app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA';

// Create axios instance for NetSuite API
const netSuiteClient = axios.create({
  baseURL: NETSUITE_API_URL,
  timeout: 30000, // 30 seconds timeout
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded',
  },
});

// Request interceptor for logging
netSuiteClient.interceptors.request.use(
  (config) => {
    console.log('NetSuite API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      data: config.data,
    });
    return config;
  },
  (error) => {
    console.error('NetSuite API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for logging and error handling
netSuiteClient.interceptors.response.use(
  (response) => {
    console.log('NetSuite API Response:', {
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error('NetSuite API Response Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

// Generic API client for other services
const apiClient = axios.create({
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for generic API
apiClient.interceptors.request.use(
  (config) => {
    console.log("config", config)
    console.log('API Request:', {
      method: config.method?.toUpperCase(),
      url: config.url,
      data: config.data,
    });
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for generic API
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', {
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    return Promise.reject(error);
  }
);

export { netSuiteClient, apiClient }; 