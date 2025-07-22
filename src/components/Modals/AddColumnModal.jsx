import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { XMarkIcon, PlusIcon, DocumentTextIcon, HashtagIcon, CalendarIcon, PhotoIcon, ListBulletIcon } from '@heroicons/react/24/outline';

const AddColumnModal = ({ isOpen, onClose }) => {
  const { currentTable, addColumn, setIsAddingColumn } = useStore();
  const [step, setStep] = useState('basic'); // Changed from 'choice' to 'basic'
  const [formData, setFormData] = useState({
    name: '',
    type: 'text',
    options: ['']
  });

  if (!isOpen || !currentTable) return null;

  const handleChoice = (choice) => {
    setStep(choice);
    if (choice === 'basic') {
      // Pre-select common column types
      setFormData({
        name: '',
        type: 'text',
        options: ['']
      });
    } else if (choice === 'advanced') {
      // Pre-select advanced column types
      setFormData({
        name: '',
        type: 'select',
        options: ['', '']
      });
    }
  };

  const handleBack = () => {
    setStep('basic');
    setFormData({
      name: '',
      type: 'text',
      options: ['']
    });
  };

  const handleAddOption = () => {
    setFormData({
      ...formData,
      options: [...formData.options, '']
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({
      ...formData,
      options: newOptions
    });
  };

  const handleRemoveOption = (index) => {
    const newOptions = formData.options.filter((_, i) => i !== index);
    setFormData({
      ...formData,
      options: newOptions
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newColumn = {
      id: Date.now().toString(),
      name: formData.name,
      type: formData.type,
      options: formData.type === 'select' ? formData.options.filter(opt => opt.trim() !== '') : undefined
    };

    addColumn(currentTable.id, newColumn);
    
    // Reset form
    setFormData({
      name: '',
      type: 'text',
      options: ['']
    });
    setStep('basic');
    onClose();
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'text':
        return <DocumentTextIcon className="h-5 w-5 text-blue-600" />;
      case 'number':
        return <HashtagIcon className="h-5 w-5 text-green-600" />;
      case 'date':
        return <CalendarIcon className="h-5 w-5 text-purple-600" />;
      case 'image':
        return <PhotoIcon className="h-5 w-5 text-orange-600" />;
      case 'select':
        return <ListBulletIcon className="h-5 w-5 text-indigo-600" />;
      default:
        return <DocumentTextIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  const getTypeDescription = (type) => {
    switch (type) {
      case 'text':
        return 'Para nombres, descripciones y texto libre';
      case 'number':
        return 'Para precios, cantidades y valores numéricos';
      case 'date':
        return 'Para fechas de lanzamiento, eventos, etc.';
      case 'image':
        return 'Para URLs de imágenes y fotos de productos';
      case 'select':
        return 'Para categorías, marcas y opciones predefinidas';
      default:
        return '';
    }
  };

  const renderChoiceStep = () => (
    <div className="text-center">
      <h3 className="text-base font-medium text-gray-900 mb-2">
        ¿Qué tipo de columna quieres agregar?
      </h3>
      <p className="text-xs text-gray-600 mb-6">
        Selecciona el tipo de columna que mejor se adapte a tus necesidades
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={() => handleChoice('basic')}
          className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <DocumentTextIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="font-medium text-gray-900 text-sm">Columna Básica</h4>
          </div>
          <p className="text-xs text-gray-600">
            Texto, números, fechas o imágenes simples
          </p>
        </button>
        
        <button
          onClick={() => handleChoice('advanced')}
          className="p-6 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all duration-200 text-left"
        >
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <ListBulletIcon className="h-6 w-6 text-indigo-600" />
            </div>
            <h4 className="font-medium text-gray-900 text-sm">Columna con Opciones</h4>
          </div>
          <p className="text-xs text-gray-600">
            Lista desplegable con opciones predefinidas
          </p>
        </button>
      </div>
    </div>
  );

  const renderBasicColumnStep = () => (
    <div>
      <h3 className="text-base font-medium text-gray-900 mb-4">
        Configurar Columna Básica
      </h3>
      
      <div className="space-y-6">
        {/* Column Name */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Nombre de la Columna
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
            placeholder="Ej: Precio, Descripción, Fecha de Lanzamiento..."
            required
          />
        </div>

        {/* Column Type */}
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            Tipo de Dato
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {['text', 'number', 'date', 'image', 'select'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, type })}
                className={`p-4 border-2 rounded-lg text-left transition-all duration-200 ${
                  formData.type === type
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  {getTypeIcon(type)}
                  <div>
                    <h4 className="font-medium text-gray-900 capitalize">
                      {type === 'text' ? 'Texto' : 
                       type === 'number' ? 'Número' : 
                       type === 'date' ? 'Fecha' : 
                       type === 'image' ? 'Imagen' : 'Lista'}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {getTypeDescription(type)}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Options for Select Type */}
        {formData.type === 'select' && (
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">
              Opciones Disponibles
            </label>
            <div className="space-y-2">
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-sm"
                    placeholder={`Opción ${index + 1}`}
                  />
                  {formData.options.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(index)}
                      className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                    >
                      <XMarkIcon className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={handleAddOption}
                className="flex items-center text-xs text-purple-600 hover:text-purple-800 mt-2"
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Agregar opción
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Agrega todas las opciones que necesites para esta columna
            </p>
          </div>
        )}
      </div>
    </div>
  );

  const renderAdvancedColumnStep = () => (
    <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Configurar Columna con Opciones
      </h3>
      
      <div className="space-y-6">
        {/* Column Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre de la Columna
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
            placeholder="Ej: Categoría, Marca, Talla..."
            required
          />
        </div>

        {/* Options */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Opciones Disponibles
          </label>
          <div className="space-y-2">
            {formData.options.map((option, index) => (
              <div key={index} className="flex items-center space-x-2">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                  placeholder={`Opción ${index + 1}`}
                />
                {formData.options.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(index)}
                    className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md transition-colors"
                  >
                    <XMarkIcon className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddOption}
              className="flex items-center text-sm text-purple-600 hover:text-purple-800 mt-2"
            >
              <PlusIcon className="h-4 w-4 mr-1" />
              Agregar opción
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Agrega todas las opciones que necesites para esta columna
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Agregar Columna</h2>
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {step === 'basic' && renderBasicColumnStep()}
          {step === 'advanced' && renderAdvancedColumnStep()}
          
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!formData.name || (formData.type === 'select' && formData.options.filter(opt => opt.trim() !== '').length < 1)}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-xs font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Agregar Columna
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddColumnModal; 