import { useEffect, useState } from 'react';
import { useStore } from './store/useStore';
import LoginForm from './components/Auth/LoginForm';
import GridView from './components/Table/GridView';
import GalleryView from './components/Table/GalleryView';
import Navbar from './components/Layout/Navbar';
import EditRowModal from './components/Modals/EditRowModal';
import EditGroupModal from './components/Modals/EditGroupModal';
import AddColumnModal from './components/Modals/AddColumnModal';
import AddProductModal from './components/Modals/AddProductModal';
import ImageViewer from './components/ImageViewer';
import ConfigurationView from './components/Config/ConfigurationView';
import Debug from './components/Debug';

function App() {
  const { 
    isAuthenticated, 
    selectedCategory, 
    currentView,
    editingRow,
    editingGroup,
    isAddingColumn,
    isAddingProduct,
    isImageViewerOpen,
    imageViewerImages,
    imageViewerInitialIndex,
    closeImageViewer,
    currentTable,
    fetchProductsFromNetSuite
  } = useStore();

  const [currentRoute, setCurrentRoute] = useState('');

  // Cargar productos al iniciar la app
  useEffect(() => {
    console.log('App - Loading products on mount');
    fetchProductsFromNetSuite();
  }, [fetchProductsFromNetSuite]);

  // Log cuando cambian los datos importantes
  useEffect(() => {
    console.log('App - State changed:', {
      isAuthenticated,
      selectedCategory,
      currentView
    });
  }, [isAuthenticated, selectedCategory, currentView]);

  // Handle hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || '/';
      setCurrentRoute(hash);
    };

    // Set initial route
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Render based on current route
  const renderContent = () => {
    // Parse the current route
    const route = currentRoute.toLowerCase();
    
    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      if (route !== '/login') {
        window.location.hash = '/login';
        return null;
      }
      return <LoginForm />;
    }

    // If authenticated but no category selected, redirect to login
    if (!selectedCategory) {
      if (route !== '/login') {
        window.location.hash = '/login';
        return null;
      }
      return <LoginForm />;
    }

    // Handle login route when already authenticated
    if (route === '/login') {
      // Redirect to selected category
      window.location.hash = `/${selectedCategory.toLowerCase()}`;
      return null;
    }

    // Check if we're on configuration route
    const categoryRoute = `/${selectedCategory.toLowerCase()}`;
    if (route === `${categoryRoute}/configuration`) {
      // Configuration view
      return (
        <div className="h-screen flex flex-col bg-gray-50">
          <Navbar />
          <main className="flex-1 overflow-hidden">
            <ConfigurationView />
          </main>
        </div>
      );
    }

    // Default to main products view for any other route when authenticated
    return (
      <div className="h-screen flex flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {currentView === 'grid' ? (
            <div className="p-4">
              <GridView />
            </div>
          ) : (
            <GalleryView />
          )}
        </main>
      </div>
    );
  };

  return (
    <>
      {renderContent()}
      
      {/* Debug Component */}
      <Debug />
      
      {/* Modals */}
      {editingRow && <EditRowModal />}
      {editingGroup && (
        <EditGroupModal 
          isOpen={!!editingGroup}
          group={editingGroup}
          onClose={() => useStore.getState().setEditingGroup(null)}
        />
      )}
      {isAddingColumn && (
        <AddColumnModal 
          isOpen={isAddingColumn}
          onClose={() => useStore.getState().setIsAddingColumn(false)}
        />
      )}
      {isAddingProduct && (
        <AddProductModal 
          isOpen={isAddingProduct}
          onClose={() => useStore.getState().setIsAddingProduct(false)}
        />
      )}
      {isImageViewerOpen && (
        <ImageViewer 
          isOpen={isImageViewerOpen}
          images={imageViewerImages}
          initialIndex={imageViewerInitialIndex}
          onClose={closeImageViewer}
        />
      )}
    </>
  );
}

export default App; 