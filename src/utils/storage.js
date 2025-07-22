// Storage utility functions for MDP App

const STORAGE_KEYS = {
  // Main app state (Zustand persistence)
  APP_STATE: 'mdp-app-state',           // Changed from 'airtable-store'
  
  // Individual keys for better data management
  NETSUITE_USER: 'netsuite_user',       // User data from NetSuite
  NETSUITE_TOKEN: 'netsuite_token',     // Authentication token
  IS_AUTHENTICATED: 'is_authenticated', // Authentication status
  SESSION_ID: 'session_id',             // Session identifier
  SESSION_EXPIRES: 'session_expires',   // Session expiration
  SELECTED_CATEGORY: 'selected_category', // Selected category
  CURRENT_VIEW: 'current_view'          // Current view (grid/gallery)
};

// Clear all MDP app data from localStorage
export const clearMDPData = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    console.log('MDP app data cleared from localStorage');
    return true;
  } catch (error) {
    console.error('Error clearing MDP data:', error);
    return false;
  }
};

// Clear ALL localStorage data (complete logout)
export const clearAllLocalStorage = () => {
  try {
    // Clear all localStorage keys
    localStorage.clear();
    console.log('All localStorage data cleared');
    return true;
  } catch (error) {
    console.error('Error clearing all localStorage:', error);
    return false;
  }
};

// Clear only app state (for resetting application state)
export const clearAppState = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.APP_STATE);
    console.log('App state cleared from localStorage');
    return true;
  } catch (error) {
    console.error('Error clearing app state:', error);
    return false;
  }
};

// Clear only NetSuite data
export const clearNetSuiteData = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.NETSUITE_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.NETSUITE_USER);
    localStorage.removeItem(STORAGE_KEYS.IS_AUTHENTICATED);
    localStorage.removeItem(STORAGE_KEYS.SESSION_ID);
    localStorage.removeItem(STORAGE_KEYS.SESSION_EXPIRES);
    console.log('NetSuite data cleared from localStorage');
    return true;
  } catch (error) {
    console.error('Error clearing NetSuite data:', error);
    return false;
  }
};

// Clear only UI preferences
export const clearUIPreferences = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.SELECTED_CATEGORY);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_VIEW);
    console.log('UI preferences cleared from localStorage');
    return true;
  } catch (error) {
    console.error('Error clearing UI preferences:', error);
    return false;
  }
};

// Get all MDP storage data (for debugging)
export const getMDPStorageData = () => {
  const data = {};
  Object.entries(STORAGE_KEYS).forEach(([key, storageKey]) => {
    try {
      const value = localStorage.getItem(storageKey);
      if (value) {
        data[key] = value;
      }
    } catch (error) {
      console.error(`Error reading ${storageKey}:`, error);
    }
  });
  return data;
};

// Check if old airtable keys exist and migrate them
export const migrateOldStorageKeys = () => {
  const oldKeys = ['airtable-store', 'airtable-storage'];
  const migrated = [];

  oldKeys.forEach(oldKey => {
    try {
      const oldValue = localStorage.getItem(oldKey);
      if (oldValue) {
        // Migrate to new key
        localStorage.setItem(STORAGE_KEYS.APP_STATE, oldValue);
        localStorage.removeItem(oldKey);
        migrated.push(oldKey);
        console.log(`Migrated ${oldKey} to ${STORAGE_KEYS.APP_STATE}`);
      }
    } catch (error) {
      console.error(`Error migrating ${oldKey}:`, error);
    }
  });

  if (migrated.length > 0) {
    console.log('Storage migration completed:', migrated);
  }

  return migrated;
};

export default {
  STORAGE_KEYS,
  clearMDPData,
  clearAllLocalStorage,
  clearAppState,
  clearNetSuiteData,
  clearUIPreferences,
  getMDPStorageData,
  migrateOldStorageKeys
}; 