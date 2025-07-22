import { netSuiteClient } from './apiClient';
import { ERROR_MESSAGES } from './constants';

class BaseService {
  constructor(tableName, fields) {
    this.tableName = tableName;
    this.fields = fields;
  }

  // Generic method to make NetSuite API calls
  async makeRequest(action, data = {}) {
    try {
      const requestData = {
        action,
        table: this.tableName,
        ...data
      };

      // Convert to URLSearchParams for form-urlencoded format
      const formData = new URLSearchParams();
      Object.keys(requestData).forEach(key => {
        if (requestData[key] !== undefined && requestData[key] !== null) {
          if (typeof requestData[key] === 'object') {
            formData.append(key, JSON.stringify(requestData[key]));
          } else {
            formData.append(key, requestData[key]);
          }
        }
      });

      const response = await netSuiteClient.post('', formData);
      return response.data;
    } catch (error) {
      console.error(`NetSuite API Error (${action}):`, error);
      
      // Handle different types of errors
      if (error.response) {
        // Server responded with error status
        const errorData = error.response.data;
        return {
          success: false,
          error: errorData.error || errorData.message || ERROR_MESSAGES.GENERIC_ERROR
        };
      } else if (error.request) {
        // Network error
        return {
          success: false,
          error: ERROR_MESSAGES.NETWORK_ERROR
        };
      } else {
        // Other error
        return {
          success: false,
          error: error.message || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    }
  }

  // Map NetSuite fields to normalized format
  mapFields(netSuiteData) {
    if (!netSuiteData) return null;

    const mapped = {};
    Object.keys(this.fields).forEach(key => {
      const netSuiteField = this.fields[key];
      if (netSuiteData[netSuiteField] !== undefined) {
        mapped[key] = netSuiteData[netSuiteField];
      }
    });

    return mapped;
  }

  // Map multiple records
  mapFieldsArray(netSuiteDataArray) {
    if (!Array.isArray(netSuiteDataArray)) return [];
    return netSuiteDataArray.map(item => this.mapFields(item));
  }

  // Reverse map: normalized format to NetSuite fields
  reverseMapFields(normalizedData) {
    if (!normalizedData) return null;

    const mapped = {};
    Object.keys(this.fields).forEach(key => {
      const netSuiteField = this.fields[key];
      if (normalizedData[key] !== undefined) {
        mapped[netSuiteField] = normalizedData[key];
      }
    });

    return mapped;
  }

  // Generic CRUD operations
  async getAll() {
    const result = await this.makeRequest('getAll');
    if (result.success) {
      return {
        success: true,
        data: this.mapFieldsArray(result.data)
      };
    }
    return result;
  }

  async getById(id) {
    const result = await this.makeRequest('getById', { id });
    if (result.success) {
      return {
        success: true,
        data: this.mapFields(result.data)
      };
    }
    return result;
  }

  async create(data) {
    const netSuiteData = this.reverseMapFields(data);
    const result = await this.makeRequest('create', { data: netSuiteData });
    if (result.success) {
      return {
        success: true,
        data: this.mapFields(result.data)
      };
    }
    return result;
  }

  async update(id, data) {
    const netSuiteData = this.reverseMapFields(data);
    const result = await this.makeRequest('update', { 
      id, 
      data: netSuiteData 
    });
    if (result.success) {
      return {
        success: true,
        data: this.mapFields(result.data)
      };
    }
    return result;
  }

  async delete(id) {
    return await this.makeRequest('delete', { id });
  }

  // Search functionality
  async search(criteria) {
    const result = await this.makeRequest('search', { criteria });
    if (result.success) {
      return {
        success: true,
        data: this.mapFieldsArray(result.data)
      };
    }
    return result;
  }

  // Get active records only
  async getActive() {
    const result = await this.makeRequest('getActive');
    if (result.success) {
      return {
        success: true,
        data: this.mapFieldsArray(result.data)
      };
    }
    return result;
  }

  // Validate required fields
  validateRequiredFields(data, requiredFields) {
    const missingFields = requiredFields.filter(field => 
      !data[field] || data[field].toString().trim() === ''
    );

    if (missingFields.length > 0) {
      return {
        success: false,
        error: `Campos requeridos faltantes: ${missingFields.join(', ')}`
      };
    }

    return { success: true };
  }

  // Handle file uploads (for images, etc.)
  async uploadFile(file, fieldName) {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('field', fieldName);
      formData.append('table', this.tableName);

      const response = await netSuiteClient.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return response.data;
    } catch (error) {
      console.error('File upload error:', error);
      return {
        success: false,
        error: 'Error al subir el archivo'
      };
    }
  }
}

export default BaseService; 