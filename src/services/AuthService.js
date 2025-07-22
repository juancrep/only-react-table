import BaseService from './BaseService';
import { netSuiteClient } from './apiClient';
import { 
  NETSUITE_TABLES, 
  NETSUITE_FIELDS, 
  API_ACTIONS,
  CATEGORY_STYLES,
  CATEGORY_ICONS,
  DEFAULT_CATEGORIES,
  ERROR_MESSAGES 
} from './constants';

class AuthService extends BaseService {
  constructor() {
    super(NETSUITE_TABLES.USERS, NETSUITE_FIELDS.USERS);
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

  // Authenticate user with NetSuite
  async authenticateUser(email, password) {
    try {
      console.log('AuthService: Attempting authentication for:', email);
      
      // Prepare form data for login - matching NetSuite API exactly
      const formData = new URLSearchParams();
      formData.append('action', 'login');
      formData.append('login', email);
      formData.append('password', password);

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      console.log('NetSuite login response:', result);

      if (result.success) {
        // Map the user data according to NetSuite response structure
        const user = {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          apellido: result.user.lastName,
          fullName: result.user.fullName,
          rolId: result.user.role?.id,
          activo: true, // NetSuite only returns active users
          role: result.user.role
        };

        console.log('Mapped user data:', user);
        console.log('Session token:', result.token);
        console.log('Session ID:', result.sessionId);
        console.log('Expires at:', result.expiresAt);

        return {
          success: true,
          user,
          token: result.token,
          sessionId: result.sessionId,
          expiresAt: result.expiresAt,
          message: result.message
        };
      } else {
        console.error('AuthService: Authentication failed for:', email, result.message);
        return {
          success: false,
          error: result.message || ERROR_MESSAGES.AUTHENTICATION_FAILED
        };
      }
    } catch (error) {
      console.error('AuthService: Authentication error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Validate token
  async validateToken(token) {
    try {
      console.log('AuthService: Validating token');
      
      const formData = new URLSearchParams();
      formData.append('action', 'verifySession');
      formData.append('token', token);

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      console.log('Token validation response:', result);

      if (result.valid) {
        // Map the user data according to NetSuite response structure
        const user = {
          id: result.user.id,
          name: result.user.name,
          email: result.user.email,
          apellido: result.user.lastName,
          fullName: result.user.fullName,
          rolId: result.user.role?.id,
          activo: true,
          role: result.user.role
        };

        return {
          success: true,
          user,
          valid: true,
          sessionId: result.sessionId,
          expiresAt: result.expiresAt
        };
      } else {
        return {
          success: false,
          error: result.message || 'Token inválido',
          valid: false
        };
      }
    } catch (error) {
      console.error('AuthService: Token validation error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR,
        valid: false
      };
    }
  }

  // Logout user
  async logout(token) {
    try {
      console.log('AuthService: Logging out user');
      
      const formData = new URLSearchParams();
      formData.append('action', 'logout');
      formData.append('token', token);

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      console.log('Logout response:', result);

      if (result.success) {
        return {
          success: true,
          message: result.message || 'Logout exitoso'
        };
      } else {
        return {
          success: false,
          error: result.message || 'Error en logout'
        };
      }
    } catch (error) {
      console.error('AuthService: Logout error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Forgot password
  async forgotPassword(email) {
    try {
      console.log('AuthService: Processing forgot password for:', email);
      
      const formData = new URLSearchParams();
      formData.append('action', 'forgotPassword');
      formData.append('email', email);

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      console.log('Forgot password response:', result);

      if (result.success) {
        return {
          success: true,
          message: result.message
        };
      } else {
        return {
          success: false,
          error: result.message || 'Error al procesar la recuperación'
        };
      }
    } catch (error) {
      console.error('AuthService: Forgot password error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Check if user is active
  async checkUserStatus(email) {
    try {
      console.log('AuthService: Checking user status for:', email);
      
      // Try to authenticate to check if user exists and is active
      const authResult = await this.authenticateUser(email, 'dummy_password');
      
      // If we get a specific error about password, user exists
      if (!authResult.success && authResult.error.includes('Contraseña incorrecta')) {
        return {
          success: true,
          active: true,
          user: null // We don't have full user data here
        };
      } else if (!authResult.success && authResult.error.includes('Usuario no encontrado')) {
        return {
          success: true,
          active: false,
          user: null
        };
      } else if (authResult.success) {
        return {
          success: true,
          active: true,
          user: authResult.user
        };
      } else {
        return {
          success: false,
          error: authResult.error
        };
      }
    } catch (error) {
      console.error('AuthService: Check user status error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get user permissions (from role)
  async getUserPermissions(userId) {
    try {
      console.log('AuthService: Getting permissions for user ID:', userId);
      
      // This would require a separate API call to get user info
      // For now, we'll return basic permissions based on role
      return {
        success: true,
        permissions: {
          canViewProducts: true,
          canEditProducts: true,
          canDeleteProducts: false,
          canManageUsers: false,
          canViewReports: true
        }
      };
    } catch (error) {
      console.error('AuthService: Get user permissions error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Refresh token (if needed in the future)
  async refreshToken(refreshToken) {
    try {
      console.log('AuthService: Refreshing token');
      
      // NetSuite doesn't have refresh tokens in this implementation
      // This would need to be implemented if required
      return {
        success: false,
        error: 'Refresh tokens no implementados en esta versión'
      };
    } catch (error) {
      console.error('AuthService: Refresh token error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Change password (would need to be implemented in NetSuite)
  async changePassword(userId, currentPassword, newPassword) {
    try {
      console.log('AuthService: Changing password for user ID:', userId);
      
      // This would need a new NetSuite API endpoint
      return {
        success: false,
        error: 'Cambio de contraseña no implementado en esta versión'
      };
    } catch (error) {
      console.error('AuthService: Change password error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Reset password (admin function - would need to be implemented in NetSuite)
  async resetPassword(userId, newPassword) {
    try {
      console.log('AuthService: Resetting password for user ID:', userId);
      
      // This would need a new NetSuite API endpoint
      return {
        success: false,
        error: 'Reset de contraseña no implementado en esta versión'
      };
    } catch (error) {
      console.error('AuthService: Reset password error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // ===== MAIN CATEGORY MANAGEMENT =====

  // Get main categories from NetSuite
  async getMainCategories() {
    try {
      console.log('AuthService: Fetching main categories from NetSuite');
      
      const formData = new URLSearchParams();
      formData.append('action', 'get-categories');
      formData.append('recordType', NETSUITE_TABLES.MAIN_CATEGORY);
      formData.append('fields', JSON.stringify([
        NETSUITE_FIELDS.MAIN_CATEGORY.id,
        NETSUITE_FIELDS.MAIN_CATEGORY.name,
        NETSUITE_FIELDS.MAIN_CATEGORY.activo
      ]));
      formData.append('filters', JSON.stringify({
        'isinactive': false // Solo registros activos (no inactivos)
      }));

      console.log('Requesting fields:', [
        NETSUITE_FIELDS.MAIN_CATEGORY.id,
        NETSUITE_FIELDS.MAIN_CATEGORY.name,
        NETSUITE_FIELDS.MAIN_CATEGORY.activo
      ]);
      console.log('Record type:', NETSUITE_TABLES.MAIN_CATEGORY);

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      console.log('NetSuite categories response:', result);

      if (result.success) {
        // Transform NetSuite data to our format - simplified with only id and value
        const categories = result.records.map((record, index) => {
          console.log(`Category ${index + 1} raw data:`, record);
          
          // Try multiple possible field names for the category name
          const categoryName = record[NETSUITE_FIELDS.MAIN_CATEGORY.name] || 
                              record.name || 
                              record.custrecord_cateprincipal_descripcion ||
                              record.descripcion ||
                              `CATEGORY_${index + 1}`;
          
          console.log(`Category ${index + 1} processed name:`, categoryName);
          
          const isActive = record[NETSUITE_FIELDS.MAIN_CATEGORY.activo] === true || record[NETSUITE_FIELDS.MAIN_CATEGORY.activo] === 'T';
          
          return {
            id: record[NETSUITE_FIELDS.MAIN_CATEGORY.id] || record.id,
            value: categoryName,
            active: isActive,
            disabled: !isActive
          };
        });

        console.log('Final processed categories:', categories);

        return {
          success: true,
          categories: categories,
          total: categories.length
        };
      } else {
        console.error('AuthService: Failed to fetch categories:', result.error);
        return {
          success: false,
          error: result.error || 'Error al obtener categorías',
          categories: DEFAULT_CATEGORIES // Fallback to default categories
        };
      }
    } catch (error) {
      console.error('AuthService: Get main categories error:', error);
      return {
        success: false,
        error: 'Error de conexión al obtener categorías',
        categories: DEFAULT_CATEGORIES // Fallback to default categories
      };
    }
  }

  // Get a specific main category by ID
  async getMainCategory(categoryId) {
    try {
      console.log('AuthService: Fetching main category ID:', categoryId);
      
      const formData = new URLSearchParams();
      formData.append('action', 'custom-record');
      formData.append('recordType', NETSUITE_TABLES.MAIN_CATEGORY);
      formData.append('fields', JSON.stringify([
        NETSUITE_FIELDS.MAIN_CATEGORY.id,
        NETSUITE_FIELDS.MAIN_CATEGORY.name,
        NETSUITE_FIELDS.MAIN_CATEGORY.activo
      ]));
      formData.append('filters', JSON.stringify({ internalid: categoryId }));

      const response = await netSuiteClient.post('', formData);
      const result = response.data;

      if (result.success && result.records.length > 0) {
        const record = result.records[0];
        const categoryName = record[NETSUITE_FIELDS.MAIN_CATEGORY.name];
        const isActive = record[NETSUITE_FIELDS.MAIN_CATEGORY.activo] === true || record[NETSUITE_FIELDS.MAIN_CATEGORY.activo] === 'T';
        
        return {
          success: true,
          category: {
            id: record[NETSUITE_FIELDS.MAIN_CATEGORY.id] || record.id,
            value: categoryName,
            active: isActive,
            disabled: !isActive
          }
        };
      } else {
        return {
          success: false,
          error: 'Categoría no encontrada'
        };
      }
    } catch (error) {
      console.error('AuthService: Get main category error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Utility functions for category management

  // Get color based on category style
  getCategoryColor(style) {
    return CATEGORY_STYLES[style?.toLowerCase()] || 'bg-gray-500';
  }

  // Get default icon for category
  getDefaultIcon(categoryName) {
    const iconMap = {
      'WOMEN': 'fa-solid fa-bag-shopping',
      'DNA': 'fa-solid fa-dna',
      'MEN': 'fa-solid fa-person',
      'MULTICATEGORIA': 'fa-solid fa-layer-group'
    };
    
    return iconMap[categoryName?.toUpperCase()] || 'fa-solid fa-box';
  }

  // Convert FontAwesome icon to emoji
  getIconEmoji(iconName) {
    return CATEGORY_ICONS[iconName] || '📦';
  }

  // Get default categories (fallback)
  getDefaultCategories() {
    return DEFAULT_CATEGORIES;
  }
}

// Create singleton instance
const authService = new AuthService();

export default authService; 