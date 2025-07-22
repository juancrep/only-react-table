import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { clearAllLocalStorage } from '../utils/storage';
import productService from '../services/ProductService';

const useStore = create(
  persist(
    (set, get) => ({
      // Auth
      user: null,
      isAuthenticated: false,

      // Products from NetSuite
      productsByCategory: {},
      productsLoading: false,
      productsError: null,
      fetchProductsFromNetSuite: async () => {
        set({ productsLoading: true, productsError: null });
        try {
          const result = await productService.getProducts();
          if (result.success) {
            set({ productsByCategory: result.data, productsLoading: false });
          } else {
            set({ productsError: result.error || 'Error al obtener productos', productsLoading: false });
          }
        } catch (error) {
          set({ productsError: error.message || 'Error de red', productsLoading: false });
        }
      },

      // View
      currentView: 'grid',

      // Filtering
      selectedCategory: null,

      // UI
      isEditingRow: false,
      editingRow: null,
      isAddingColumn: false,
      isAddingProduct: false,
      isAddingGroup: false,
      isEditingGroup: false,
      editingGroup: null,

      // Image Viewer
      isImageViewerOpen: false,
      imageViewerImages: [],
      imageViewerInitialIndex: 0,
      openImageViewer: (images, initialIndex = 0) => {
        set({
          isImageViewerOpen: true,
          imageViewerImages: images,
          imageViewerInitialIndex: initialIndex
        });
      },
      closeImageViewer: () => {
        set({
          isImageViewerOpen: false,
          imageViewerImages: [],
          imageViewerInitialIndex: 0
        });
      },

      // Row Selection
      selectedRows: new Set(),
      toggleRowSelection: (rowId) => {
        const { selectedRows } = get();
        const newSet = new Set(selectedRows);
        if (newSet.has(rowId)) {
          newSet.delete(rowId);
        } else {
          newSet.add(rowId);
        }
        set({ selectedRows: newSet });
      },
      selectAllRows: (rowIds) => {
        set({ selectedRows: new Set(rowIds) });
      },
      clearRowSelection: () => {
        set({ selectedRows: new Set() });
      },

      // Editing
      setEditingRow: (row) => {
        set({ editingRow: row, isEditingRow: true });
      },
      setEditingGroup: (group) => {
        set({ editingGroup: group, isEditingGroup: true });
      },

      // Delete Row
      deleteRow: (categoryId, groupId, rowId) => {
        const { productsByCategory } = get();
        const categoryProducts = productsByCategory[categoryId];
        if (categoryProducts && categoryProducts[groupId]) {
          const updatedProducts = categoryProducts[groupId].filter(product => product.id !== rowId);
          const updatedCategoryProducts = {
            ...categoryProducts,
            [groupId]: updatedProducts
          };
          const updatedProductsByCategory = {
            ...productsByCategory,
            [categoryId]: updatedCategoryProducts
          };
          set({ productsByCategory: updatedProductsByCategory });
        }
      },

      // Actions
      login: (user) => {
        set({ user, isAuthenticated: true });
        localStorage.setItem('netsuite_user', JSON.stringify(user));
        localStorage.setItem('is_authenticated', JSON.stringify(true));
        if (user.token) {
          localStorage.setItem('netsuite_token', JSON.stringify(user.token));
        }
        if (user.sessionId) {
          localStorage.setItem('session_id', JSON.stringify(user.sessionId));
        }
        if (user.expiresAt) {
          localStorage.setItem('session_expires', JSON.stringify(user.expiresAt));
        }
      },
      logout: () => {
        const token = localStorage.getItem('netsuite_token');
        const parsedToken = token ? JSON.parse(token) : null;
        set({ 
          user: null, 
          isAuthenticated: false,
          selectedCategory: null,
          selectedRows: new Set()
        });
        clearAllLocalStorage();
        localStorage.removeItem('mdp-app-state');
        if (parsedToken) {
          import('../services/AuthService').then(({ default: authService }) => {
            authService.logout(parsedToken).catch(error => {
              console.error('NetSuite logout error:', error);
            });
          });
        }
      },
      setCurrentView: (view) => {
        set({ currentView: view });
        const state = get();
        if (state.isAuthenticated && state.user) {
          if (view) {
            localStorage.setItem('current_view', JSON.stringify(view));
          } else {
            localStorage.removeItem('current_view');
          }
        }
      },
      setSelectedCategory: (category) => {
        set({ selectedCategory: category });
        const state = get();
        if (state.isAuthenticated && state.user) {
          if (category) {
            localStorage.setItem('selected_category', JSON.stringify(category));
          } else {
            localStorage.removeItem('selected_category');
          }
        }
      },
      // ... (mantener el resto de acciones de UI, modales, selección, etc. pero eliminar toda referencia a tables/currentTable/sampleTable)
    }),
    {
      name: 'mdp-app-state',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        currentView: state.currentView,
        selectedCategory: state.selectedCategory
      }),
      onRehydrateStorage: () => (state) => {
        // ... (mantener lógica de rehidratación solo para los nuevos estados)
      }
    }
  )
);

export { useStore }; 