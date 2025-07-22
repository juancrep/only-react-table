import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { 
  ChevronDownIcon, 
  ChevronRightIcon,
  ChevronDoubleRightIcon,
  ChevronDoubleDownIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

const GalleryView = () => {
  const { 
    productsByCategory,
    productsLoading,
    productsError,
    selectedCategory,
    openImageViewer,
    setEditingRow,
    deleteRow
  } = useStore();
  
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [allExpanded, setAllExpanded] = useState(false);
  const [selectedSeason, setSelectedSeason] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Loader
  if (productsLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Cargando productos...</p>
      </div>
    );
  }
  if (productsError) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500">{productsError}</p>
      </div>
    );
  }
  if (!selectedCategory) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Selecciona una categoría para ver los productos</p>
      </div>
    );
  }

  // Transformar productsByCategory[selectedCategory] en grupos
  const categoryGroups = productsByCategory[selectedCategory] || {};
  const allRows = Object.values(categoryGroups).flat();

  // Extraer valores únicos de NUMTEMPORADA
  const uniqueSeasons = [...new Set(allRows.map(row => row.NUMTEMPORADA || row.numTemporada || row.numtemporada).filter(Boolean))].sort();

  // Función para buscar en todos los campos de un producto
  const searchInProduct = (product, searchTerm) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    
    return Object.values(product).some(value => {
      if (value === null || value === undefined) return false;
      return value.toString().toLowerCase().includes(term);
    });
  };

  // Filtrar grupos por temporada y búsqueda
  const filteredGroups = Object.entries(categoryGroups).map(([groupName, products]) => {
    let filteredRows = products;
    
    // Filtrar por temporada
    if (selectedSeason) {
      filteredRows = filteredRows.filter(row => 
        (row.NUMTEMPORADA || row.numTemporada || row.numtemporada) === selectedSeason
      );
    }
    
    // Filtrar por búsqueda
    if (searchTerm) {
      filteredRows = filteredRows.filter(row => searchInProduct(row, searchTerm));
    }
    
    return {
      id: groupName,
      name: groupName,
      rows: filteredRows,
      foto: filteredRows[0]?.foto?.[0] || '',
      additionalPhotos: filteredRows[0]?.fotoAdicional || []
    };
  }).filter(group => group.rows.length > 0);

  const groups = filteredGroups;

  const toggleGroup = (groupId) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  const toggleAllGroups = () => {
    if (allExpanded) {
      setExpandedGroups(new Set());
      setAllExpanded(false);
    } else {
      setExpandedGroups(new Set(groups.map(group => group.id)));
      setAllExpanded(true);
    }
  };

  const handleImageClick = (images, initialIndex = 0) => {
    openImageViewer(images, initialIndex);
  };

  const handleEditProduct = (product) => {
    setEditingRow(product);
  };

  const handleDeleteProduct = (productId, groupId) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      deleteRow(selectedCategory, groupId, productId);
    }
  };

  const getRepresentativeImage = (group) => {
    // Get the first image from the first product in the group
    const firstProduct = group.rows[0];
    if (firstProduct) {
      // Intentar diferentes formas de acceder a la imagen
      if (firstProduct.foto && firstProduct.foto[0]) {
        return firstProduct.foto[0];
      }
      if (firstProduct.FOTO) {
        return firstProduct.FOTO;
      }
      if (firstProduct.foto && typeof firstProduct.foto === 'string') {
        return firstProduct.foto;
      }
    }
    return null;
  };

  const getAdditionalImages = (group) => {
    const images = [];
    group.rows.forEach(product => {
      // Intentar diferentes formas de acceder a las imágenes
      if (product.foto && product.foto[0]) {
        images.push(product.foto[0]);
      } else if (product.FOTO) {
        images.push(product.FOTO);
      } else if (product.foto && typeof product.foto === 'string') {
        images.push(product.foto);
      }
      
      if (product.fotoAdicional) {
        const additionalPhotos = Array.isArray(product.fotoAdicional) 
          ? product.fotoAdicional 
          : [product.fotoAdicional];
        images.push(...additionalPhotos);
      } else if (product['FOTOS ADICIONALES']) {
        const additionalPhotos = Array.isArray(product['FOTOS ADICIONALES']) 
          ? product['FOTOS ADICIONALES'] 
          : [product['FOTOS ADICIONALES']];
        images.push(...additionalPhotos);
      }
    });
    return images.slice(0, 3); // Limit to 3 additional images
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-gray-900">Vista de Galería</h1>
          <button
            onClick={toggleAllGroups}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            {allExpanded ? (
              <>
                <ChevronDoubleDownIcon className="h-4 w-4 mr-2" />
                Contraer Todo
              </>
            ) : (
              <>
                <ChevronDoubleRightIcon className="h-4 w-4 mr-2" />
                Expandir Todo
              </>
            )}
          </button>
          <span className="text-sm text-gray-500">
            {expandedGroups.size} de {groups.length} grupos expandidos
          </span>
        </div>
      </div>

      {/* Filtros de Búsqueda y Temporada */}
      <div className="mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            {/* Caja de Búsqueda */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-2">
                Buscar en todos los campos:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar productos..."
                  className="w-64 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Filtro de Temporada */}
            {uniqueSeasons.length > 0 && (
              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-700 mb-2">
                  Filtrar por Temporada:
                </label>
                <select
                  value={selectedSeason}
                  onChange={(e) => setSelectedSeason(e.target.value)}
                  className="w-48 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                >
                  <option value="">Todas las temporadas</option>
                  {uniqueSeasons.map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Botón de limpiar filtros */}
            {(searchTerm || selectedSeason) && (
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedSeason('');
                  }}
                  className="px-3 py-2 text-sm text-gray-600 hover:text-gray-800 underline"
                >
                  Limpiar todos los filtros
                </button>
              </div>
            )}
          </div>

          {/* Estado de filtros activos */}
          <div className="text-sm text-gray-600">
            {searchTerm && (
              <span className="mr-4">
                Búsqueda: <span className="font-medium">"{searchTerm}"</span>
              </span>
            )}
            {selectedSeason && (
              <span>
                Temporada: <span className="font-medium">{selectedSeason}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Groups */}
      <div className="space-y-6">
        {groups.map((group) => {
          const isExpanded = expandedGroups.has(group.id);
          const representativeImage = getRepresentativeImage(group);
          const additionalImages = getAdditionalImages(group);

          return (
            <div key={group.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Group Header */}
              <div 
                className="p-4 cursor-pointer hover:bg-gray-50 border-b border-gray-200"
                onClick={() => toggleGroup(group.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    {isExpanded ? (
                      <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                    ) : (
                      <ChevronRightIcon className="h-5 w-5 text-gray-500" />
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-medium text-gray-900">
                          {group.rows.length} productos
                        </span>
                        {selectedCategory && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-pink-100 text-pink-800">
                            {selectedCategory}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        {group.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Group Content: Always show photos, only show details if expanded */}
              <div className="p-4">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                  {/* Representative Photo */}
                  <div className="lg:col-span-1">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Foto</h3>
                    {representativeImage ? (
                      <div 
                        className="relative w-32 h-32 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity border border-black"
                        onClick={() => handleImageClick([representativeImage], 0)}
                      >
                        <img
                          src={representativeImage}
                          alt="Foto representativa"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center border border-black">
                        <span className="text-gray-400 text-xs">Sin imagen</span>
                      </div>
                    )}
                  </div>

                  {/* Additional Photos */}
                  <div className="lg:col-span-3">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Fotos Adicionales</h3>
                    <div className="flex space-x-3">
                      {additionalImages.length > 0 ? (
                        additionalImages.map((image, index) => (
                          <div
                            key={index}
                            className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity flex-shrink-0 border border-black"
                            onClick={() => handleImageClick(additionalImages, index)}
                          >
                            <img
                              src={image}
                              alt={`Foto adicional ${index + 1}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ))
                      ) : (
                        <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center border border-black">
                          <span className="text-gray-400 text-xs">Sin fotos</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Product Details: Only if expanded */}
                {isExpanded && (
                  <div className="mt-6">
                    <h3 className="text-sm font-medium text-gray-700 mb-3">Productos del Grupo</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                      {group.rows.map((product) => (
                        <div key={product.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                          <div className="space-y-1">
                            {/* Product Information */}
                            <div className="space-y-1 text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600 font-medium">REF:</span>
                                <span className="text-gray-900 truncate">{product['COD. REF. PROVEE.'] || product.codRefProvee || 'N/A'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 font-medium">INT:</span>
                                <span className="text-gray-900 truncate">{product['CODIGO INTERNO NEG'] || product.codigoInterno || 'N/A'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 font-medium">BAR:</span>
                                <span className="text-gray-900 truncate">{product['CODIGO DE BARRAS'] || product.codigoBarras || 'N/A'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600 font-medium">SKU:</span>
                                <span className="text-gray-900 truncate">{product.SKU || product.sku || 'N/A'}</span>
                              </div>
                              {product.NOMBRE && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600 font-medium">NOM:</span>
                                  <span className="text-gray-900 truncate">{product.NOMBRE}</span>
                                </div>
                              )}
                              {product.CATEGORIA && (
                                <div className="flex justify-between">
                                  <span className="text-gray-600 font-medium">CAT:</span>
                                  <span className="text-gray-900 truncate">{product.CATEGORIA}</span>
                                </div>
                              )}
                            </div>
                            {/* Action Buttons */}
                            <div className="flex justify-end space-x-1 pt-2">
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="text-blue-600 hover:text-blue-900 p-1"
                                title="Editar producto"
                              >
                                <PencilIcon className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id, group.id)}
                                className="text-red-600 hover:text-red-900 p-1"
                                title="Eliminar producto"
                              >
                                <TrashIcon className="h-3 w-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {groups.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">📷</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay grupos de productos</h3>
          <p className="text-gray-500">
            {selectedCategory 
              ? `No se encontraron productos en la categoría "${selectedCategory}"`
              : 'Selecciona una categoría para ver los productos'
            }
          </p>
        </div>
      )}
    </div>
  );
};

export default GalleryView; 