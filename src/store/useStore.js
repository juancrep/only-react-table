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
          console.log('fetchProductsFromNetSuite result:', result);
          if (result.success) {
            console.log('Products loaded successfully:', {
              categories: Object.keys(result.data),
              totalProducts: Object.values(result.data).flat().length
            });
            set({ productsByCategory: result.data, productsLoading: false });
          } else {
            console.error('Failed to load products:', result.error);
            set({ productsError: result.error || 'Error al obtener productos', productsLoading: false });
          }
        } catch (error) {
          console.error('Error in fetchProductsFromNetSuite:', error);
          set({ productsError: error.message || 'Error de red', productsLoading: false });
        }
      },

      // View
      currentView: 'grid',

      // Filtering
      selectedCategory: null,
      selectedSeason: '',
      setSelectedSeason: (season) => {
        console.log('setSelectedSeason called with:', season);
        set({ selectedSeason: season });
      },
      
      // Función para obtener el valor efectivo del filtro de temporada
      getEffectiveSeason: () => {
        const { selectedSeason, productsByCategory, selectedCategory } = get();
        if (selectedSeason) return selectedSeason;
        
        // Si no hay temporada seleccionada, obtener la primera disponible
        if (selectedCategory && productsByCategory[selectedCategory]) {
          const allProducts = Object.values(productsByCategory[selectedCategory]).flat();
          const uniqueSeasons = [...new Set(allProducts.map(p => p.NUMTEMPORADA || p.numTemporada || p.numtemporada).filter(Boolean))].sort();
          return uniqueSeasons[0] || '';
        }
        return '';
      },

      // UI
      isEditingRow: false,
      editingRow: null,
      isAddingColumn: false,
      isAddingProduct: false,
      isAddingGroup: false,
      isEditingGroup: false,
      editingGroup: null,

      // Table and Groups
      currentTable: {
        id: 'products',
        name: 'Productos',
        columns: [
          { id: 'GRUPO', name: 'GRUPO', type: 'text' },
          { id: 'FOTO', name: 'FOTO', type: 'image' },
          { id: 'FOTOS ADICIONALES', name: 'FOTOS ADICIONALES', type: 'image' },
          { id: 'COD. REF. PROVEE.', name: 'COD. REF. PROVEE.', type: 'text' },
          { id: 'CODIGO INTERNO NEG', name: 'CODIGO INTERNO NEG', type: 'text' },
          { id: 'CODIGO DE BARRAS', name: 'CODIGO DE BARRAS', type: 'text' },
          { id: 'SKU', name: 'SKU', type: 'text' },
          { id: 'MARCA', name: 'MARCA', type: 'text' },
          { id: 'CATEGORIA', name: 'CATEGORIA', type: 'text' },
          { id: 'SUBCATEGORÍA', name: 'SUBCATEGORÍA', type: 'text' },
          { id: 'USO', name: 'USO', type: 'text' },
          { id: 'SUB-USO', name: 'SUB-USO', type: 'text' },
          { id: 'TENDENCIA', name: 'TENDENCIA', type: 'text' },
          { id: 'TEXTURA', name: 'TEXTURA', type: 'text' },
          { id: 'EVENTO', name: 'EVENTO', type: 'text' },
          { id: 'FAMILIA', name: 'FAMILIA', type: 'text' },
          { id: 'MODELO (NOMBRE COMÚN)', name: 'MODELO (NOMBRE COMÚN)', type: 'text' },
          { id: 'ESTRUCTURA', name: 'ESTRUCTURA', type: 'text' },
          { id: 'MATERIAL', name: 'MATERIAL', type: 'text' },
          { id: 'COLOR', name: 'COLOR', type: 'text' },
          { id: 'TALLA', name: 'TALLA', type: 'text' },
          { id: 'PRECIO', name: 'PRECIO', type: 'number' },
          { id: 'DESCRIPCIÓN', name: 'DESCRIPCIÓN', type: 'text' }
        ],
        groups: []
      },

      // Group and Row Actions
      addRowToGroup: (tableId, groupId, row) => {
        const { productsByCategory, selectedCategory } = get();
        if (!selectedCategory) return;
        
        const categoryProducts = productsByCategory[selectedCategory] || {};
        const groupProducts = categoryProducts[groupId] || [];
        
        const updatedGroupProducts = [...groupProducts, row];
        const updatedCategoryProducts = {
          ...categoryProducts,
          [groupId]: updatedGroupProducts
        };
        const updatedProductsByCategory = {
          ...productsByCategory,
          [selectedCategory]: updatedCategoryProducts
        };
        
        set({ productsByCategory: updatedProductsByCategory });
      },

      addGroup: (tableId, group) => {
        const { productsByCategory, selectedCategory } = get();
        if (!selectedCategory) return;
        
        const categoryProducts = productsByCategory[selectedCategory] || {};
        const updatedCategoryProducts = {
          ...categoryProducts,
          [group.id]: group.rows || []
        };
        const updatedProductsByCategory = {
          ...productsByCategory,
          [selectedCategory]: updatedCategoryProducts
        };
        
        set({ productsByCategory: updatedProductsByCategory });
      },

      // Modal Actions
      setIsAddingProduct: (isAdding) => set({ isAddingProduct: isAdding }),
      setIsAddingColumn: (isAdding) => set({ isAddingColumn: isAdding }),
      setIsAddingGroup: (isAdding) => set({ isAddingGroup: isAdding }),
      setIsEditingGroup: (isEditing) => set({ isEditingGroup: isEditing }),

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
        selectedCategory: state.selectedCategory,
        selectedSeason: state.selectedSeason,
        selectedRows: state.selectedRows
      }),
      onRehydrateStorage: () => (state) => {
        // Asegurar que selectedRows sea siempre un Set válido
        if (state && state.selectedRows) {
          // Si selectedRows existe pero no es un Set, convertirlo
          if (!(state.selectedRows instanceof Set)) {
            state.selectedRows = new Set(Array.isArray(state.selectedRows) ? state.selectedRows : []);
          }
        } else {
          // Si no existe, inicializar como Set vacío
          state.selectedRows = new Set();
        }
      }
    }
  )
);

export { useStore }; 