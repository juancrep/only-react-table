import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { clearMDPData, clearAppState, clearNetSuiteData, clearUIPreferences, getMDPStorageData, migrateOldStorageKeys } from '../utils/storage';

const Debug = () => {
  const { 
    user, 
    isAuthenticated, 
    selectedCategory, 
    productsByCategory
  } = useStore();

  const [minimized, setMinimized] = useState(false);

  if (!user?.token) return null; // Only show if user has NetSuite token

  const handleClearAllData = () => {
    if (confirm('¿Estás seguro de que quieres limpiar todos los datos de la aplicación?')) {
      clearMDPData();
      window.location.reload();
    }
  };

  const handleClearAppState = () => {
    if (confirm('¿Estás seguro de que quieres limpiar solo el estado de la aplicación?')) {
      clearAppState();
      window.location.reload();
    }
  };

  const handleClearNetSuiteData = () => {
    if (confirm('¿Estás seguro de que quieres limpiar solo los datos de NetSuite?')) {
      clearNetSuiteData();
      window.location.reload();
    }
  };

  const handleClearUIPreferences = () => {
    if (confirm('¿Estás seguro de que quieres limpiar solo las preferencias de UI?')) {
      clearUIPreferences();
      window.location.reload();
    }
  };

  const handleMigrateOldKeys = () => {
    const migrated = migrateOldStorageKeys();
    if (migrated.length > 0) {
      alert(`Migración completada: ${migrated.join(', ')}`);
      window.location.reload();
    } else {
      alert('No se encontraron claves antiguas para migrar');
    }
  };

  const storageData = getMDPStorageData();

  // Mostrar resumen de productsByCategory
  const categoryKeys = Object.keys(productsByCategory);
  const selectedGroups = productsByCategory[selectedCategory] || {};
  const groupKeys = Object.keys(selectedGroups);
  const totalProducts = groupKeys.reduce((acc, g) => acc + (selectedGroups[g]?.length || 0), 0);

  // Extraer temporadas únicas de la categoría seleccionada
  const allRows = Object.values(selectedGroups).flat();
  const uniqueSeasons = [...new Set(allRows.map(row => row.NUMTEMPORADA || row.numTemporada || row.numtemporada).filter(Boolean))].sort();

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 bg-black bg-opacity-90 text-white rounded-lg z-50 cursor-pointer flex items-center px-4 py-2 shadow-lg max-w-xs" style={{minWidth: 120}}>
        <span className="font-bold text-xs flex-1">🔧 Debug - NetSuite User</span>
        <button
          onClick={() => setMinimized(false)}
          className="ml-2 text-white hover:text-gray-300 focus:outline-none text-lg"
          title="Restaurar ventana de debug"
        >
          ⬆️
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black bg-opacity-90 text-white p-4 rounded-lg text-xs max-w-sm z-50 shadow-lg">
      <div className="flex items-center justify-between mb-2">
        <div className="font-bold">🔧 Debug - NetSuite User</div>
        <button
          onClick={() => setMinimized(true)}
          className="text-white hover:text-gray-300 focus:outline-none text-lg"
          title="Minimizar ventana de debug"
        >
          –
        </button>
      </div>
      <div className="space-y-1 mb-3">
        <div><strong>Auth:</strong> {isAuthenticated ? '✅' : '❌'}</div>
        <div><strong>User ID:</strong> {user?.id || 'N/A'}</div>
        <div><strong>Name:</strong> {user?.name || 'N/A'}</div>
        <div><strong>Email:</strong> {user?.email || 'N/A'}</div>
        <div><strong>Apellido:</strong> {user?.apellido || 'N/A'}</div>
        <div><strong>Rol ID:</strong> {user?.rolId || 'N/A'}</div>
        <div><strong>Activo:</strong> {user?.activo ? '✅' : '❌'}</div>
        <div><strong>Token:</strong> {user?.token ? '✅' : '❌'}</div>
        <div><strong>Category:</strong> {selectedCategory || 'N/A'}</div>
        {uniqueSeasons.length > 0 && (
          <div><strong>Temporadas:</strong> {uniqueSeasons.join(', ')}</div>
        )}
        <div><strong>Categories:</strong> {categoryKeys.join(', ') || 'N/A'}</div>
        <div><strong>Groups in Selected:</strong> {groupKeys.length}</div>
        <div><strong>Total Products in Selected:</strong> {totalProducts}</div>
        <div><strong>Environment:</strong> {import.meta.env.MODE}</div>
        <div><strong>Hash:</strong> {window.location.hash}</div>
      </div>
      <div className="border-t border-gray-600 pt-2">
        <div className="font-bold mb-1">💾 Storage Keys:</div>
        <div className="space-y-1 text-xs">
          {Object.entries(storageData).map(([key, value]) => (
            <div key={key}>
              <strong>{key}:</strong> {value ? '✅' : '❌'}
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-gray-600 pt-2 mt-2">
        <div className="font-bold mb-1">🛠️ Actions:</div>
        <div className="space-y-1">
          <button 
            onClick={handleMigrateOldKeys}
            className="w-full bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs"
          >
            Migrate Old Keys
          </button>
          <button 
            onClick={handleClearUIPreferences}
            className="w-full bg-green-600 hover:bg-green-700 px-2 py-1 rounded text-xs"
          >
            Clear UI Prefs
          </button>
          <button 
            onClick={handleClearNetSuiteData}
            className="w-full bg-orange-600 hover:bg-orange-700 px-2 py-1 rounded text-xs"
          >
            Clear NetSuite
          </button>
          <button 
            onClick={handleClearAppState}
            className="w-full bg-yellow-600 hover:bg-yellow-700 px-2 py-1 rounded text-xs"
          >
            Clear App State
          </button>
          <button 
            onClick={handleClearAllData}
            className="w-full bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  );
};

export default Debug; 