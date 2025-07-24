import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { XMarkIcon, FolderIcon, PlusIcon, LinkIcon } from '@heroicons/react/24/outline';

const AddProductModal = ({ isOpen, onClose }) => {
  const { 
    currentTable, 
    addRowToGroup, 
    addGroup, 
    productsByCategory, 
    selectedCategory,
    selectedSeason: storeSelectedSeason,
    getEffectiveSeason,
    setIsAddingProduct 
  } = useStore();
  
  const [step, setStep] = useState('choice'); // 'choice', 'existing', 'new'
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [formData, setFormData] = useState({});

  if (!isOpen || !currentTable || !selectedCategory) return null;

  // Obtener el valor efectivo del filtro de temporada
  const effectiveSeason = getEffectiveSeason();

  // Resetear el estado cuando cambie la temporada
  useEffect(() => {
    if (step === 'existing' && selectedGroupId) {
      // Verificar si el grupo seleccionado sigue siendo válido para la nueva temporada
      const existingGroups = productsByCategory[selectedCategory] || {};
      const filteredGroups = effectiveSeason 
        ? Object.entries(existingGroups).reduce((acc, [groupName, products]) => {
            const seasonProducts = products.filter(product => {
              const productSeason = product.NUMTEMPORADA || product.numTemporada || product.numtemporada;
              return productSeason === effectiveSeason;
            });
            if (seasonProducts.length > 0) {
              acc[groupName] = seasonProducts;
            }
            return acc;
          }, {})
        : existingGroups;
      
      if (!filteredGroups[selectedGroupId]) {
        setSelectedGroupId('');
      }
    }
  }, [effectiveSeason, selectedCategory, productsByCategory, step, selectedGroupId]);

  // Obtener grupos existentes de la categoría seleccionada
  const existingGroups = productsByCategory[selectedCategory] || {};
  
  // Filtrar grupos por temporada seleccionada (si hay temporada seleccionada)
  const filteredGroups = effectiveSeason 
    ? Object.entries(existingGroups).reduce((acc, [groupName, products]) => {
        // Buscar productos que tengan exactamente la temporada seleccionada
        const seasonProducts = products.filter(product => {
          const productSeason = product.NUMTEMPORADA || product.numTemporada || product.numtemporada;
          return productSeason === effectiveSeason;
        });
        
        if (seasonProducts.length > 0) {
          acc[groupName] = seasonProducts;
        }
        return acc;
      }, {})
    : existingGroups; // Si no hay temporada seleccionada, mostrar todos los grupos
  
  const groupNames = Object.keys(filteredGroups);
  
  // Ordenar grupos de manera numérica descendente (G_24, G_23, ..., G_2, G_1)
  const sortedGroupNames = groupNames.sort((a, b) => {
    const numA = parseInt(a.replace('G_', '')) || 0;
    const numB = parseInt(b.replace('G_', '')) || 0;
    return numB - numA; // Orden descendente
  });

  const handleChoice = (choice) => {
    setStep(choice);
    if (choice === 'existing') {
      // Auto-select first group if available (ahora será el grupo con número más alto)
      if (sortedGroupNames.length > 0) {
        setSelectedGroupId(sortedGroupNames[0]);
      }
    } else if (choice === 'new') {
      // Auto-generate new group name based on the highest group number + 1
      const highestNumber = sortedGroupNames.length > 0 
        ? Math.max(...sortedGroupNames.map(name => parseInt(name.replace('G_', '')) || 0))
        : 0;
      const nextGroupNumber = highestNumber + 1;
      setNewGroupName(`G_${nextGroupNumber}`);
    }
  };

  const handleBack = () => {
    setStep('choice');
    setSelectedGroupId('');
    setNewGroupName('');
    setFormData({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (step === 'existing') {
      // Add to existing group
      const newRow = {
        id: `row_${Date.now()}`,
        'GRUPO': selectedGroupId,
        'FOTO': formData['FOTO'] || '',
        'FOTOS ADICIONALES': formData['FOTOS ADICIONALES'] || '',
        'COD. REF. PROVEE.': formData['COD. REF. PROVEE.'] || '',
        'CODIGO INTERNO NEG': formData['CODIGO INTERNO NEG'] || '',
        'CODIGO DE BARRAS': formData['CODIGO DE BARRAS'] || '',
        'SKU': formData['SKU'] || '',
        'MARCA': formData['MARCA'] || '',
        'CATEGORIA': selectedCategory,
        'SUBCATEGORÍA': formData['SUBCATEGORÍA'] || '',
        'USO': formData['USO'] || '',
        'SUB-USO': formData['SUB-USO'] || '',
        'TENDENCIA': formData['TENDENCIA'] || '',
        'TEXTURA': formData['TEXTURA'] || '',
        'EVENTO': formData['EVENTO'] || '',
        'FAMILIA': formData['FAMILIA'] || '',
        'MODELO (NOMBRE COMÚN)': formData['MODELO (NOMBRE COMÚN)'] || '',
        'ESTRUCTURA': formData['ESTRUCTURA'] || '',
        'MATERIAL': formData['MATERIAL'] || '',
        'COLOR': formData['COLOR'] || '',
        'TALLA': formData['TALLA'] || '',
        'PRECIO': formData['PRECIO'] || 0,
        'DESCRIPCIÓN': formData['DESCRIPCIÓN'] || '',
        'NUMTEMPORADA': effectiveSeason || formData['NUMTEMPORADA'] || ''
      };
      
      addRowToGroup(currentTable.id, selectedGroupId, newRow);
    } else if (step === 'new') {
      // Create new group and add product
      const newRow = {
        id: `row_${Date.now()}`,
        'GRUPO': newGroupName,
        'FOTO': formData['FOTO'] || '',
        'FOTOS ADICIONALES': formData['FOTOS ADICIONALES'] || '',
        'COD. REF. PROVEE.': formData['COD. REF. PROVEE.'] || '',
        'CODIGO INTERNO NEG': formData['CODIGO INTERNO NEG'] || '',
        'CODIGO DE BARRAS': formData['CODIGO DE BARRAS'] || '',
        'SKU': formData['SKU'] || '',
        'MARCA': formData['MARCA'] || '',
        'CATEGORIA': selectedCategory,
        'SUBCATEGORÍA': formData['SUBCATEGORÍA'] || '',
        'USO': formData['USO'] || '',
        'SUB-USO': formData['SUB-USO'] || '',
        'TENDENCIA': formData['TENDENCIA'] || '',
        'TEXTURA': formData['TEXTURA'] || '',
        'EVENTO': formData['EVENTO'] || '',
        'FAMILIA': formData['FAMILIA'] || '',
        'MODELO (NOMBRE COMÚN)': formData['MODELO (NOMBRE COMÚN)'] || '',
        'ESTRUCTURA': formData['ESTRUCTURA'] || '',
        'MATERIAL': formData['MATERIAL'] || '',
        'COLOR': formData['COLOR'] || '',
        'TALLA': formData['TALLA'] || '',
        'PRECIO': formData['PRECIO'] || 0,
        'DESCRIPCIÓN': formData['DESCRIPCIÓN'] || '',
        'NUMTEMPORADA': effectiveSeason || formData['NUMTEMPORADA'] || ''
      };
      
      const newGroup = {
        id: newGroupName,
        name: newGroupName,
        description: `Colección ${newGroupName}`,
        category: selectedCategory,
        rows: [newRow]
      };
      
      addGroup(currentTable.id, newGroup);
    }
    
    onClose();
    setStep('choice');
    setSelectedGroupId('');
    setNewGroupName('');
    setFormData({});
  };

  const renderChoiceStep = () => (
    <div className="text-center">
      <h3 className="text-standard font-medium text-gray-900 mb-2">
        ¿Cómo quieres agregar el producto?
      </h3>
      <p className="text-small text-gray-600 mb-6">
        Puedes agregar el producto a un grupo existente o crear un nuevo grupo
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => handleChoice('existing')}
          className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <LinkIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="font-medium text-gray-900 text-standard">Agregar a Grupo Existente</h4>
          </div>
          <p className="text-small text-gray-600">
            Selecciona un grupo existente para agregar el producto
          </p>
        </button>
        
        <button
          onClick={() => handleChoice('new')}
          className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <PlusIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="font-medium text-gray-900 text-standard">Crear Nuevo Grupo</h4>
          </div>
          <p className="text-small text-gray-600">
            Crea un nuevo grupo y agrega el producto
          </p>
        </button>
      </div>
    </div>
  );

  const renderExistingGroupStep = () => (
    <div>
      <h3 className="text-standard font-medium text-gray-900 mb-4">
        Seleccionar Grupo Existente
      </h3>
      
      {/* Mensaje cuando no hay grupos disponibles */}
      {effectiveSeason && groupNames.length === 0 && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-standard text-red-800 font-medium">
            No hay grupos disponibles para la temporada "{effectiveSeason}"
          </p>
          <p className="text-small text-red-600 mt-1">
            Debes crear un nuevo grupo para esta temporada
          </p>
        </div>
      )}
      
      <div className="mb-6">
        <label className="block text-small font-medium text-gray-700 mb-2">
          Grupo
        </label>
        <select
          value={selectedGroupId}
          onChange={(e) => setSelectedGroupId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
          disabled={effectiveSeason && groupNames.length === 0}
        >
          <option value="">
            {effectiveSeason && groupNames.length === 0 
              ? "No hay grupos disponibles para esta temporada" 
              : "Seleccionar un grupo..."}
          </option>
          {sortedGroupNames.map(groupName => (
            <option key={groupName} value={groupName}>
              {groupName} ({filteredGroups[groupName]?.length || 0} productos)
            </option>
          ))}
        </select>
      </div>
      
      {selectedGroupId && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h4 className="font-medium text-gray-900 mb-2 text-standard">
            Información del Grupo Seleccionado
          </h4>
          <p className="text-small text-gray-600">
            Grupo: {selectedGroupId} - {filteredGroups[selectedGroupId]?.length || 0} productos
            {effectiveSeason && ` de la temporada ${effectiveSeason}`}
          </p>
        </div>
      )}
    </div>
  );

  const renderNewGroupStep = () => (
    <div>
      <h3 className="text-standard font-medium text-gray-900 mb-4">
        Crear Nuevo Grupo
      </h3>
      
      <div className="mb-6">
        <label className="block text-small font-medium text-gray-700 mb-2">
          Nombre del Grupo
        </label>
        <input
          type="text"
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
          placeholder="Ej: G_15"
        />
        <p className="text-small text-gray-500 mt-1">
          El número se autoincrementa automáticamente basado en los grupos de la temporada actual
        </p>
      </div>
    </div>
  );

  const renderProductForm = () => (
    <div>
      <h3 className="text-large font-medium text-gray-900 mb-4">
        Información del Producto
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentTable.columns
          .filter(column => !['GRUPO'].includes(column.name))
          .map((column) => (
            <div key={column.id}>
              <label className="block text-standard font-medium text-gray-700 mb-2">
                {column.name}
              </label>
              {column.type === 'select' ? (
                <select
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Seleccionar...</option>
                  {column.options?.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              ) : column.type === 'image' ? (
                <input
                  type="url"
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  placeholder="URL de la imagen"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                />
              ) : column.type === 'number' ? (
                <input
                  type="number"
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                />
              ) : (
                <input
                  type="text"
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                />
              )}
            </div>
          ))}
      </div>
    </div>
  );

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
      key={`modal-${effectiveSeason}-${selectedCategory}`}
    >
      <div 
        className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            {step !== 'choice' && (
              <button
                onClick={handleBack}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h2 className="text-xl-standard font-semibold text-gray-900">Agregar Producto</h2>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {step === 'choice' && renderChoiceStep()}
          {step === 'existing' && renderExistingGroupStep()}
          {step === 'new' && renderNewGroupStep()}
          
          {step !== 'choice' && (
            <>
              {renderProductForm()}
              
              <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-standard font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={step === 'existing' && (!selectedGroupId || (effectiveSeason && groupNames.length === 0))}
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-standard font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {step === 'existing' ? 'Agregar al Grupo' : 'Crear Grupo y Agregar'}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default AddProductModal; 