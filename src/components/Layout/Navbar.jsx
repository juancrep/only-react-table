import React from 'react';
import { useStore } from '../../store/useStore';
import { 
  ViewColumnsIcon, 
  PhotoIcon, 
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  UserIcon,
  DocumentArrowDownIcon,
  FunnelIcon,
  ArrowLeftIcon
} from '@heroicons/react/24/outline';

const Navbar = () => {
  const { 
    user, 
    selectedCategory, 
    currentView, 
    setCurrentView, 
    logout,
    selectedRows,
    exportSelectedRowsToCSV,
    clearRowSelection
  } = useStore();

  // Check if we're on configuration page
  const isOnConfiguration = window.location.hash.includes('/configuration');

  const handleLogout = () => {
    logout();
    window.location.hash = '/';
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
  };

  const handleExport = () => {
    if (selectedRows.size === 0) {
      alert('Selecciona al menos un producto para exportar');
      return;
    }
    exportSelectedRowsToCSV();
  };

  const handleConfiguration = () => {
    window.location.hash = `/${selectedCategory.toLowerCase()}/configuration`;
  };

  const handleBackToProducts = () => {
    window.location.hash = `/${selectedCategory.toLowerCase()}`;
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'WOMEN': return 'bg-pink-500';
      case 'DNA': return 'bg-purple-500';
      case 'MEN': return 'bg-blue-500';
      case 'MULTICATEGORIA': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 rounded flex items-center justify-center">
                <img 
                  src="https://8019768.app.netsuite.com/core/media/media.nl?id=1714485&c=8019768&h=d_ZxeV9dSimbmIbDIzxuXtZ3G5GS-HMMaIVIxbNy4hidcAIm&fcts=20250720223757&whence=" 
                  alt="MDP Logo" 
                  className="h-7 w-7 object-contain"
                />
              </div>
              <h1 className="text-base font-semibold text-gray-900">
                Sistema MDP
              </h1>
            </div>

            {/* Category Filter */}
            {selectedCategory && (
              <div className="ml-6 flex items-center space-x-2">
                <FunnelIcon className="h-4 w-4 text-gray-400" />
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${getCategoryColor(selectedCategory)}`}>
                  {selectedCategory}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* Back to Products Button (only on configuration page) */}
            {isOnConfiguration && (
              <button
                onClick={handleBackToProducts}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                ← Volver a Productos
              </button>
            )}

            {/* View Toggle */}
            <div className="flex items-center bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => handleViewChange('grid')}
                className={`p-2 rounded-md ${
                  currentView === 'grid'
                    ? 'bg-white shadow-sm text-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Vista de tabla"
              >
                <ViewColumnsIcon className="h-5 w-5" />
              </button>
              <button
                onClick={() => handleViewChange('gallery')}
                className={`p-2 rounded-md ${
                  currentView === 'gallery'
                    ? 'bg-white shadow-sm text-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Vista de galería"
              >
                <PhotoIcon className="h-5 w-5" />
              </button>
            </div>

            {/* Configuration Button */}
            <button
              onClick={handleConfiguration}
              className="p-2 text-gray-500 hover:text-gray-700 rounded-md"
              title="Configuración"
            >
              <Cog6ToothIcon className="h-5 w-5" />
            </button>

            {/* Export Button */}
            {selectedRows.size > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-500">
                  {selectedRows.size} seleccionado{selectedRows.size !== 1 ? 's' : ''}
                </span>
                <button
                  onClick={handleExport}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                  title="Exportar CSV"
                >
                  <DocumentArrowDownIcon className="h-4 w-4 mr-1" />
                  Exportar CSV
                </button>
                <button
                  onClick={clearRowSelection}
                  className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                  title="Limpiar selección"
                >
                  Limpiar
                </button>
              </div>
            )}

            {/* User Menu */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 text-xs text-gray-700">
                <UserIcon className="h-4 w-4" />
                <span>{user?.name || 'jpena'}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-500 hover:text-gray-700 rounded-md"
                title="Cerrar sesión"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 