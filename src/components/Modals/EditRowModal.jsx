import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { XMarkIcon } from '@heroicons/react/24/outline';

const EditRowModal = () => {
  const { editingRow, currentTable, updateRow, setEditingRow } = useStore();
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (editingRow) {
      setFormData({ ...editingRow });
    }
  }, [editingRow]);

  if (!editingRow || !currentTable) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    updateRow(currentTable.id, editingRow.groupId, editingRow.id, formData);
    setEditingRow(null);
  };

  const handleClose = () => {
    setEditingRow(null);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={handleClose}
    >
      <div 
        className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Editar Producto</h2>
          <button 
            onClick={handleClose} 
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {currentTable.columns.map((column) => (
            <div key={column.id}>
              <label className="block text-xs font-medium text-gray-700 mb-2">
                {column.name}
              </label>
              {column.type === 'select' ? (
                <select
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-sm"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-sm"
                />
              ) : (
                <input
                  type={column.type === 'number' ? 'number' : 'text'}
                  value={formData[column.name] || ''}
                  onChange={(e) => setFormData({ ...formData, [column.name]: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500 text-sm"
                />
              )}
            </div>
          ))}

          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-xs font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-xs font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditRowModal; 