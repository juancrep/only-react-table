import BaseService from './BaseService';
import { NETSUITE_TABLES, NETSUITE_FIELDS, API_ACTIONS, ERROR_MESSAGES } from './constants';

class UserService extends BaseService {
  constructor() {
    super(NETSUITE_TABLES.USERS, NETSUITE_FIELDS.USERS);
  }

  // Get user data by ID
  async getUserData(userId) {
    try {
      console.log('UserService: Fetching user data for ID:', userId);
      
      const result = await this.makeRequest(API_ACTIONS.GET_USER, { id: userId });
      
      if (result.success) {
        return {
          success: true,
          user: this.mapFields(result.user)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('UserService: Get user data error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Update user data
  async updateUserData(userId, userData) {
    try {
      console.log('UserService: Updating user data for ID:', userId, userData);
      
      // Validate required fields for update
      const validation = this.validateRequiredFields(userData, ['name', 'email']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest(API_ACTIONS.UPDATE_USER, {
        id: userId,
        data: this.reverseMapFields(userData)
      });

      if (result.success) {
        return {
          success: true,
          user: this.mapFields(result.user)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Update user error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get all users
  async getAllUsers() {
    try {
      console.log('UserService: Fetching all users');
      
      const result = await this.makeRequest(API_ACTIONS.GET_ALL_USERS);
      
      if (result.success) {
        return {
          success: true,
          users: this.mapFieldsArray(result.users)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Get all users error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get active users only
  async getActiveUsers() {
    try {
      console.log('UserService: Fetching active users');
      
      const result = await this.makeRequest('getActiveUsers');
      
      if (result.success) {
        return {
          success: true,
          users: this.mapFieldsArray(result.users)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Get active users error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Search users by criteria
  async searchUsers(criteria) {
    try {
      console.log('UserService: Searching users with criteria:', criteria);
      
      const result = await this.makeRequest('searchUsers', { criteria });
      
      if (result.success) {
        return {
          success: true,
          users: this.mapFieldsArray(result.users)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Search users error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Create new user
  async createUser(userData) {
    try {
      console.log('UserService: Creating new user:', userData);
      
      // Validate required fields
      const requiredFields = ['name', 'email', 'clave'];
      const validation = this.validateRequiredFields(userData, requiredFields);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createUser', {
        data: this.reverseMapFields(userData)
      });

      if (result.success) {
        return {
          success: true,
          user: this.mapFields(result.user)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Create user error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Delete user
  async deleteUser(userId) {
    try {
      console.log('UserService: Deleting user ID:', userId);
      
      const result = await this.makeRequest('deleteUser', { id: userId });

      if (result.success) {
        return {
          success: true,
          message: 'Usuario eliminado exitosamente'
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Delete user error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Activate/Deactivate user
  async toggleUserStatus(userId, active) {
    try {
      console.log('UserService: Toggling user status for ID:', userId, 'Active:', active);
      
      const result = await this.makeRequest('toggleUserStatus', {
        id: userId,
        active
      });

      if (result.success) {
        return {
          success: true,
          user: this.mapFields(result.user)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Toggle user status error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get users by role
  async getUsersByRole(roleId) {
    try {
      console.log('UserService: Fetching users by role ID:', roleId);
      
      const result = await this.makeRequest('getUsersByRole', { roleId });
      
      if (result.success) {
        return {
          success: true,
          users: this.mapFieldsArray(result.users)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('UserService: Get users by role error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Bulk operations
  async bulkUpdateUsers(users) {
    try {
      console.log('UserService: Bulk updating users:', users.length);
      
      const result = await this.makeRequest('bulkUpdateUsers', { users });
      
      if (result.success) {
        return {
          success: true,
          updated: result.updated,
          failed: result.failed
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Bulk update users error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get user statistics
  async getUserStats() {
    try {
      console.log('UserService: Fetching user statistics');
      
      const result = await this.makeRequest('getUserStats');
      
      if (result.success) {
        return {
          success: true,
          stats: result.stats
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('UserService: Get user stats error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }
}

// Create singleton instance
const userService = new UserService();

export default userService; 