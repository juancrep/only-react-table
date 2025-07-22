import BaseService from './BaseService';

class ConfigurationService extends BaseService {
  constructor() {
    super();
  }

  // Fetch categories from NetSuite custom record
  async fetchCategories() {
    try {
      console.log('Fetching categories from NetSuite custom record...');
      
      const response = await this.apiClient.post('/api/netsuite/custom-record', {
        recordType: 'customrecord_mdp_tb_categoria_principal',
        fields: [
          'internalid',
          'name',
          'custrecord_cateprincipal_descripcion',
          'custrecord_cateprincipal_icono',
          'custrecord_cateprincipal_estilo',
          'custrecord_cateprincipal_activo',
          'created'
        ],
        filters: {
          'isinactive': false // Solo registros activos (no inactivos)
        }
      });

      if (response.data.success) {
        console.log('Categories fetched successfully:', response.data.records);
        
        // Transform NetSuite data to our format based on real data structure
        const categories = response.data.records.map((record, index) => {
          const categoryName = record.name || record.custrecord_cateprincipal_descripcion || `CATEGORY_${index + 1}`;
          const isActive = record.custrecord_cateprincipal_activo === true || record.custrecord_cateprincipal_activo === 'T';
          
          return {
            id: record.internalid || record.id,
            value: categoryName,
            label: `${categoryName} - ${record.custrecord_cateprincipal_descripcion || 'Sin descripción'}`,
            description: record.custrecord_cateprincipal_descripcion || '',
            icon: record.custrecord_cateprincipal_icono || this.getDefaultIcon(categoryName),
            active: isActive,
            color: this.getCategoryColor(record.custrecord_cateprincipal_estilo || categoryName),
            disabled: !isActive,
            style: record.custrecord_cateprincipal_estilo || 'default',
            createdAt: record.created
          };
        });

        return {
          success: true,
          categories: categories
        };
      } else {
        console.error('Failed to fetch categories:', response.data.error);
        return {
          success: false,
          error: response.data.error || 'Error al obtener categorías',
          categories: this.getDefaultCategories() // Fallback to default categories
        };
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      return {
        success: false,
        error: 'Error de conexión al obtener categorías',
        categories: this.getDefaultCategories() // Fallback to default categories
      };
    }
  }

  // Get default categories as fallback
  getDefaultCategories() {
    return [
      { 
        id: 1,
        value: 'WOMEN', 
        label: 'WOMEN - Linea para mujeres.',
        description: 'Linea para mujeres.',
        icon: 'fa-solid fa-bag-shopping',
        active: true,
        color: 'bg-red-500',
        disabled: false,
        style: 'danger',
        createdAt: '2025-10-07T11:13:00.000Z'
      },
      { 
        id: 2,
        value: 'DNA', 
        label: 'DNA - Linea DNA.',
        description: 'Linea DNA.',
        icon: 'fa-solid fa-dna',
        active: false,
        color: 'bg-blue-500',
        disabled: true,
        style: 'info',
        createdAt: '2025-10-07T11:13:00.000Z'
      },
      { 
        id: 3,
        value: 'MEN', 
        label: 'MEN - Linea para varones.',
        description: 'Linea para varones.',
        icon: 'fa-solid fa-person',
        active: false,
        color: 'bg-green-500',
        disabled: true,
        style: 'success',
        createdAt: '2025-10-07T11:13:00.000Z'
      },
      { 
        id: 4,
        value: 'MULTICATEGORIA', 
        label: 'MULTICATEGORIA - Linea multicategoria.',
        description: 'Linea multicategoria.',
        icon: 'fa-solid fa-layer-group',
        active: false,
        color: 'bg-yellow-500',
        disabled: true,
        style: 'warning',
        createdAt: '2025-10-07T11:14:00.000Z'
      }
    ];
  }

  // Get color based on category name or style
  getCategoryColor(categoryNameOrStyle) {
    // Map NetSuite style values to Tailwind colors
    const styleColors = {
      'danger': 'bg-red-500',
      'info': 'bg-blue-500', 
      'success': 'bg-green-500',
      'warning': 'bg-yellow-500',
      'default': 'bg-gray-500',
      'primary': 'bg-purple-500',
      'secondary': 'bg-indigo-500'
    };
    
    // First check if it's a style value
    if (styleColors[categoryNameOrStyle?.toLowerCase()]) {
      return styleColors[categoryNameOrStyle.toLowerCase()];
    }
    
    // Fallback to category name mapping
    const categoryColors = {
      'WOMEN': 'bg-pink-500',
      'DNA': 'bg-purple-500', 
      'MEN': 'bg-blue-500',
      'MULTICATEGORIA': 'bg-green-500',
      'HANDBAGS': 'bg-red-500',
      'ACCESORIOS': 'bg-yellow-500',
      'CALZADO': 'bg-indigo-500',
      'ROPA': 'bg-teal-500'
    };
    
    return categoryColors[categoryNameOrStyle?.toUpperCase()] || 'bg-gray-500';
  }

  // Get default icon based on category name
  getDefaultIcon(categoryName) {
    const icons = {
      'WOMEN': '👩',
      'DNA': '🧬',
      'MEN': '👨',
      'MULTICATEGORIA': '🛍️',
      'HANDBAGS': '👜',
      'ACCESORIOS': '👕',
      'CALZADO': '👟',
      'ROPA': '👚'
    };
    return icons[categoryName?.toUpperCase()] || '📦';
  }

  // Get all configuration options
  async getAllConfigurationOptions() {
    try {
      console.log('ConfigurationService: Fetching all configuration options');
      
      const [
        structuresResult,
        sizesResult,
        compartmentsResult,
        laptopPortsResult,
        colorsResult,
        materialsResult
      ] = await Promise.all([
        this.getStructures(),
        this.getSizes(),
        this.getCompartments(),
        this.getLaptopPorts(),
        this.getColors(),
        this.getMaterials()
      ]);

      return {
        success: true,
        configurations: {
          structures: structuresResult.success ? structuresResult.data : [],
          sizes: sizesResult.success ? sizesResult.data : [],
          compartments: compartmentsResult.success ? compartmentsResult.data : [],
          laptopPorts: laptopPortsResult.success ? laptopPortsResult.data : [],
          colors: colorsResult.success ? colorsResult.data : [],
          materials: materialsResult.success ? materialsResult.data : []
        }
      };
    } catch (error) {
      console.error('ConfigurationService: Get all configuration options error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Structure methods
  async getStructures() {
    try {
      console.log('ConfigurationService: Fetching structures');
      
      const result = await this.makeRequest(API_ACTIONS.GET_STRUCTURES);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.structures)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get structures error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createStructure(structureData) {
    try {
      console.log('ConfigurationService: Creating structure:', structureData);
      
      const validation = this.validateRequiredFields(structureData, ['nombre']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createStructure', {
        data: this.reverseMapFields(structureData)
      });

      if (result.success) {
        return {
          success: true,
          structure: this.mapFields(result.structure)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create structure error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Size methods
  async getSizes() {
    try {
      console.log('ConfigurationService: Fetching sizes');
      
      const result = await this.makeRequest(API_ACTIONS.GET_SIZES);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.sizes)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get sizes error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createSize(sizeData) {
    try {
      console.log('ConfigurationService: Creating size:', sizeData);
      
      const validation = this.validateRequiredFields(sizeData, ['nombre']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createSize', {
        data: this.reverseMapFields(sizeData)
      });

      if (result.success) {
        return {
          success: true,
          size: this.mapFields(result.size)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create size error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Compartment methods
  async getCompartments() {
    try {
      console.log('ConfigurationService: Fetching compartments');
      
      const result = await this.makeRequest(API_ACTIONS.GET_COMPARTMENTS);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.compartments)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get compartments error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createCompartment(compartmentData) {
    try {
      console.log('ConfigurationService: Creating compartment:', compartmentData);
      
      const validation = this.validateRequiredFields(compartmentData, ['nombre']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createCompartment', {
        data: this.reverseMapFields(compartmentData)
      });

      if (result.success) {
        return {
          success: true,
          compartment: this.mapFields(result.compartment)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create compartment error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Laptop port methods
  async getLaptopPorts() {
    try {
      console.log('ConfigurationService: Fetching laptop ports');
      
      const result = await this.makeRequest(API_ACTIONS.GET_LAPTOP_PORTS);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.laptopPorts)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get laptop ports error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createLaptopPort(laptopPortData) {
    try {
      console.log('ConfigurationService: Creating laptop port:', laptopPortData);
      
      const validation = this.validateRequiredFields(laptopPortData, ['nombre']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createLaptopPort', {
        data: this.reverseMapFields(laptopPortData)
      });

      if (result.success) {
        return {
          success: true,
          laptopPort: this.mapFields(result.laptopPort)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create laptop port error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Color methods
  async getColors() {
    try {
      console.log('ConfigurationService: Fetching colors');
      
      const result = await this.makeRequest(API_ACTIONS.GET_COLORS);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.colors)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get colors error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createColor(colorData) {
    try {
      console.log('ConfigurationService: Creating color:', colorData);
      
      const validation = this.validateRequiredFields(colorData, ['nombre', 'codigo']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createColor', {
        data: this.reverseMapFields(colorData)
      });

      if (result.success) {
        return {
          success: true,
          color: this.mapFields(result.color)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create color error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Material methods
  async getMaterials() {
    try {
      console.log('ConfigurationService: Fetching materials');
      
      const result = await this.makeRequest(API_ACTIONS.GET_MATERIALS);
      
      if (result.success) {
        return {
          success: true,
          data: this.mapFieldsArray(result.materials)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Get materials error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  async createMaterial(materialData) {
    try {
      console.log('ConfigurationService: Creating material:', materialData);
      
      const validation = this.validateRequiredFields(materialData, ['nombre']);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest('createMaterial', {
        data: this.reverseMapFields(materialData)
      });

      if (result.success) {
        return {
          success: true,
          material: this.mapFields(result.material)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Create material error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Bulk operations for configuration
  async bulkCreateConfigurations(configurations) {
    try {
      console.log('ConfigurationService: Bulk creating configurations:', configurations);
      
      const result = await this.makeRequest('bulkCreateConfigurations', { configurations });
      
      if (result.success) {
        return {
          success: true,
          created: result.created,
          failed: result.failed
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ConfigurationService: Bulk create configurations error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get configuration statistics
  async getConfigurationStats() {
    try {
      console.log('ConfigurationService: Fetching configuration statistics');
      
      const result = await this.makeRequest('getConfigurationStats');
      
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
      console.error('ConfigurationService: Get configuration stats error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }
}

// Create singleton instance
const configurationService = new ConfigurationService();

export default configurationService; 