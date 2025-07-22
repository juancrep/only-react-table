import BaseService from './BaseService';
import { NETSUITE_TABLES, NETSUITE_FIELDS, API_ACTIONS, ERROR_MESSAGES } from './constants';

class ProductService extends BaseService {
  constructor() {
    super(NETSUITE_TABLES.PRODUCTS, NETSUITE_FIELDS.PRODUCTS);
  }

  // Get products by category
  async getProductsByCategory(category) {
    try {
      console.log('ProductService: Fetching products by category:', category);
      
      const result = await this.makeRequest('getProductsByCategory', { category });
      
      if (result.success) {
        return {
          success: true,
          products: this.mapFieldsArray(result.products)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Get products by category error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get products by brand
  async getProductsByBrand(brand) {
    try {
      console.log('ProductService: Fetching products by brand:', brand);
      
      const result = await this.makeRequest('getProductsByBrand', { brand });
      
      if (result.success) {
        return {
          success: true,
          products: this.mapFieldsArray(result.products)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Get products by brand error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get products by supplier
  async getProductsBySupplier(supplier) {
    try {
      console.log('ProductService: Fetching products by supplier:', supplier);
      
      const result = await this.makeRequest('getProductsBySupplier', { supplier });
      
      if (result.success) {
        return {
          success: true,
          products: this.mapFieldsArray(result.products)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Get products by supplier error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Search products by multiple criteria
  async searchProducts(criteria) {
    try {
      console.log('ProductService: Searching products with criteria:', criteria);
      
      const result = await this.makeRequest(API_ACTIONS.SEARCH_PRODUCTS, { criteria });
      
      if (result.success) {
        return {
          success: true,
          products: this.mapFieldsArray(result.products)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Search products error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get product by SKU
  async getProductBySKU(sku) {
    try {
      console.log('ProductService: Fetching product by SKU:', sku);
      
      const result = await this.makeRequest('getProductBySKU', { sku });
      
      if (result.success) {
        return {
          success: true,
          product: this.mapFields(result.product)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Get product by SKU error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get product by barcode
  async getProductByBarcode(barcode) {
    try {
      console.log('ProductService: Fetching product by barcode:', barcode);
      
      const result = await this.makeRequest('getProductByBarcode', { barcode });
      
      if (result.success) {
        return {
          success: true,
          product: this.mapFields(result.product)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.NOT_FOUND
        };
      }
    } catch (error) {
      console.error('ProductService: Get product by barcode error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Create new product with validation
  async createProduct(productData) {
    try {
      console.log('ProductService: Creating new product:', productData);
      
      // Validate required fields
      const requiredFields = ['nombre', 'categoria', 'marca', 'proveedor'];
      const validation = this.validateRequiredFields(productData, requiredFields);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest(API_ACTIONS.CREATE_PRODUCT, {
        data: this.reverseMapFields(productData)
      });

      if (result.success) {
        return {
          success: true,
          product: this.mapFields(result.product)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ProductService: Create product error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Update product with validation
  async updateProduct(productId, productData) {
    try {
      console.log('ProductService: Updating product ID:', productId, productData);
      
      // Validate required fields
      const requiredFields = ['nombre', 'categoria', 'marca', 'proveedor'];
      const validation = this.validateRequiredFields(productData, requiredFields);
      if (!validation.success) {
        return validation;
      }

      const result = await this.makeRequest(API_ACTIONS.UPDATE_PRODUCT, {
        id: productId,
        data: this.reverseMapFields(productData)
      });

      if (result.success) {
        return {
          success: true,
          product: this.mapFields(result.product)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ProductService: Update product error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Upload product image
  async uploadProductImage(productId, imageFile) {
    try {
      console.log('ProductService: Uploading image for product ID:', productId);
      
      const result = await this.uploadFile(imageFile, 'foto');
      
      if (result.success) {
        // Update product with new image URL
        const updateResult = await this.updateProduct(productId, {
          foto: result.url
        });
        
        return updateResult;
      } else {
        return result;
      }
    } catch (error) {
      console.error('ProductService: Upload product image error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Upload additional product images
  async uploadAdditionalImages(productId, imageFiles) {
    try {
      console.log('ProductService: Uploading additional images for product ID:', productId);
      
      const uploadPromises = imageFiles.map(file => this.uploadFile(file, 'fotosAdicionales'));
      const results = await Promise.all(uploadPromises);
      
      const successfulUploads = results.filter(result => result.success);
      const imageUrls = successfulUploads.map(result => result.url);
      
      if (imageUrls.length > 0) {
        // Update product with new additional image URLs
        const updateResult = await this.updateProduct(productId, {
          fotosAdicionales: imageUrls
        });
        
        return updateResult;
      } else {
        return {
          success: false,
          error: 'No se pudieron subir las imágenes'
        };
      }
    } catch (error) {
      console.error('ProductService: Upload additional images error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get products with images
  async getProductsWithImages() {
    try {
      console.log('ProductService: Fetching products with images');
      
      const result = await this.makeRequest('getProductsWithImages');
      
      if (result.success) {
        return {
          success: true,
          products: this.mapFieldsArray(result.products)
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ProductService: Get products with images error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get product statistics
  async getProductStats() {
    try {
      console.log('ProductService: Fetching product statistics');
      
      const result = await this.makeRequest('getProductStats');
      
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
      console.error('ProductService: Get product stats error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Bulk operations
  async bulkUpdateProducts(products) {
    try {
      console.log('ProductService: Bulk updating products:', products.length);
      
      const result = await this.makeRequest('bulkUpdateProducts', { products });
      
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
      console.error('ProductService: Bulk update products error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Import products from CSV/Excel
  async importProducts(file) {
    try {
      console.log('ProductService: Importing products from file');
      
      const formData = new FormData();
      formData.append('file', file);
      formData.append('action', 'importProducts');
      formData.append('table', this.tableName);

      const result = await this.makeRequest('importProducts', formData);
      
      if (result.success) {
        return {
          success: true,
          imported: result.imported,
          failed: result.failed,
          errors: result.errors
        };
      } else {
        return {
          success: false,
          error: result.error || ERROR_MESSAGES.GENERIC_ERROR
        };
      }
    } catch (error) {
      console.error('ProductService: Import products error:', error);
      return {
        success: false,
        error: ERROR_MESSAGES.NETWORK_ERROR
      };
    }
  }

  // Get all products grouped by category and group, with photos
  async getProducts() {
    try {
      console.log('ProductService: Fetching all products (getProducts)');
      const { netSuiteClient } = await import('./apiClient');
      const formData = new URLSearchParams();
      formData.append('action', 'getProducts');
      const response = await netSuiteClient.post('', formData);
      const result = response.data;
      if (result.success) {
        return {
          success: true,
          data: result.data,
          message: result.message
        };
      } else {
        return {
          success: false,
          error: result.message || 'Error al obtener productos',
          data: {}
        };
      }
    } catch (error) {
      console.error('ProductService: getProducts error:', error);
      return {
        success: false,
        error: 'Error de conexión al obtener productos',
        data: {}
      };
    }
  }
}

// Create singleton instance
const productService = new ProductService();

export default productService; 