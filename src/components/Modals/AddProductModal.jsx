import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { XMarkIcon, FolderIcon, PlusIcon, LinkIcon } from '@heroicons/react/24/outline';

const AddProductModal = ({ isOpen, onClose }) => {
  const { currentTable, addRowToGroup, addGroup } = useStore();
  const [step, setStep] = useState('choice'); // 'choice', 'existing', 'new'
  const [selectedGroupId, setSelectedGroupId] = useState('');
  const [newGroupName, setNewGroupName] = useState('');
  const [formData, setFormData] = useState({});

  if (!isOpen || !currentTable) return null;

  const handleChoice = (choice) => {
    setStep(choice);
    if (choice === 'existing') {
      // Auto-select first group if available
      const groups = currentTable.groups.filter(g => g.category === 'WOMEN');
      if (groups.length > 0) {
        setSelectedGroupId(groups[0].id);
      }
    } else if (choice === 'new') {
      // Auto-generate new group name
      const nextGroupNumber = currentTable.groups.length + 1;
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
        groupId: selectedGroupId,
        'GRUPO': currentTable.groups.find(g => g.id === selectedGroupId)?.name || '',
        'FOTO': formData['FOTO'] || '',
        'FOTOS ADICIONALES': formData['FOTOS ADICIONALES'] || '',
        'COD. REF. PROVEE.': formData['COD. REF. PROVEE.'] || '',
        'CODIGO INTERNO NEG': formData['CODIGO INTERNO NEG'] || '',
        'CODIGO DE BARRAS': formData['CODIGO DE BARRAS'] || '',
        'SKU': formData['SKU'] || '',
        'MARCA': formData['MARCA'] || '',
        'CATEGORIA': 'WOMEN',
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
        'DESCRIPCIÓN': formData['DESCRIPCIÓN'] || ''
      };
      
      addRowToGroup(currentTable.id, selectedGroupId, newRow);
    } else if (step === 'new') {
      // Create new group and add product
      const nextGroupNumber = currentTable.groups.length + 1;
      const newGroupId = `G_${nextGroupNumber}`;
      
      const newGroup = {
        id: newGroupId,
        name: newGroupName,
        description: `Colección ${newGroupName}`,
        category: 'WOMEN',
        representativePhoto: formData['FOTO'] || '',
        additionalPhotos: formData['FOTOS ADICIONALES'] ? [formData['FOTOS ADICIONALES']] : [],
        rows: []
      };
      
      const newRow = {
        id: `row_${Date.now()}`,
        groupId: newGroupId,
        'GRUPO': newGroupName,
        'FOTO': formData['FOTO'] || '',
        'FOTOS ADICIONALES': formData['FOTOS ADICIONALES'] || '',
        'COD. REF. PROVEE.': formData['COD. REF. PROVEE.'] || '',
        'CODIGO INTERNO NEG': formData['CODIGO INTERNO NEG'] || '',
        'CODIGO DE BARRAS': formData['CODIGO DE BARRAS'] || '',
        'SKU': formData['SKU'] || '',
        'MARCA': formData['MARCA'] || '',
        'CATEGORIA': 'WOMEN',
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
        'DESCRIPCIÓN': formData['DESCRIPCIÓN'] || ''
      };
      
      newGroup.rows.push(newRow);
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
      <h3 className="text-base font-medium text-gray-900 mb-2">
        ¿Cómo quieres agregar el producto?
      </h3>
      <p className="text-xs text-gray-600 mb-6">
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
            <h4 className="font-medium text-gray-900 text-sm">Agregar a Grupo Existente</h4>
          </div>
          <p className="text-xs text-gray-600">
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
            <h4 className="font-medium text-gray-900 text-sm">Crear Nuevo Grupo</h4>
          </div>
          <p className="text-xs text-gray-600">
            Crea un nuevo grupo y agrega el producto
          </p>
        </button>
      </div>
    </div>
  );

  const renderExistingGroupStep = () => (
    <div>
      <h3 className="text-base font-medium text-gray-900 mb-4">
        Seleccionar Grupo Existente
      </h3>
      
      <div className="mb-6">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Grupo
        </label>
        <select
          value={selectedGroupId}
          onChange={(e) => setSelectedGroupId(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
        >
          <option value="">Seleccionar un grupo...</option>
          {currentTable.groups
            .filter(group => group.category === 'WOMEN')
            .map(group => (
              <option key={group.id} value={group.id}>
                {group.name} ({group.rows.length} productos)
              </option>
            ))}
        </select>
      </div>
      
      {selectedGroupId && (
        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h4 className="font-medium text-gray-900 mb-2 text-sm">
            Información del Grupo Seleccionado
          </h4>
          <p className="text-xs text-gray-600">
            {currentTable.groups.find(g => g.id === selectedGroupId)?.description || 'Sin descripción'}
          </p>
        </div>
      )}
    </div>
  );

  const renderNewGroupStep = () => (
    <div>
      <h3 className="text-base font-medium text-gray-900 mb-4">
        Crear Nuevo Grupo
      </h3>
      
      <div className="mb-6">
        <label className="block text-xs font-medium text-gray-700 mb-2">
          Nombre del Grupo
        </label>
        <input
          type="text"
          value={newGroupName}
          onChange={(e) => setNewGroupName(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
          placeholder="Ej: G_15"
        />
        <p className="text-xs text-gray-500 mt-1">
          El número se autoincrementa automáticamente
        </p>
      </div>
    </div>
  );

  const renderProductForm = () => (
    <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Información del Producto
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {currentTable.columns
          .filter(column => !['GRUPO'].includes(column.name))
          .map((column) => (
            <div key={column.id}>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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
            <h2 className="text-xl font-semibold text-gray-900">Agregar Producto</h2>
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
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={step === 'existing' && !selectedGroupId}
                  className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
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