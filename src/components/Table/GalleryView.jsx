import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { 
  ChevronDownIcon, 
  ChevronRightIcon,
  ChevronDoubleRightIcon,
  ChevronDoubleDownIcon,
  PencilIcon,
  TrashIcon,
  PlusIcon,
  DocumentPlusIcon
} from '@heroicons/react/24/outline';

const GalleryView = () => {
  const { 
    productsByCategory,
    productsLoading,
    productsError,
    selectedCategory,
    selectedSeason: storeSelectedSeason,
    setSelectedSeason,
    setIsAddingProduct,
    setIsAddingColumn,
    openImageViewer,
    setEditingRow,
    deleteRow
  } = useStore();
  
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [allExpanded, setAllExpanded] = useState(false);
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

  // Debug logs
  console.log('GalleryView Debug:', {
    selectedCategory,
    selectedSeason: storeSelectedSeason,
    uniqueSeasons,
    totalProducts: allRows.length,
    categoryGroups: Object.keys(categoryGroups)
  });

  // Debug: verificar campos de temporada en los primeros productos
  if (allRows.length > 0) {
    const firstProduct = allRows[0];
    console.log('First product season fields:', {
      NUMTEMPORADA: firstProduct.NUMTEMPORADA,
      numTemporada: firstProduct.numTemporada,
      numtemporada: firstProduct.numtemporada,
      allFields: Object.keys(firstProduct).filter(key => key.toLowerCase().includes('temporada')),
      allFields: Object.keys(firstProduct)
    });
    
    // Verificar si hay algún campo que contenga "temporada" en cualquier formato
    const seasonFields = Object.keys(firstProduct).filter(key => 
      key.toLowerCase().includes('temporada') || 
      key.toLowerCase().includes('season') ||
      key.toLowerCase().includes('temp')
    );
    console.log('All possible season fields:', seasonFields);
    
    // Mostrar todos los campos del primer producto para debug
    console.log('All fields in first product:', Object.keys(firstProduct));
  }

  // Función para buscar en todos los campos de un producto
  const searchInProduct = (product, searchTerm) => {
    if (!searchTerm) return true;
    const term = searchTerm.toLowerCase();
    
    return Object.values(product).some(value => {
      if (value === null || value === undefined) return false;
      return value.toString().toLowerCase().includes(term);
    });
  };

  // Justo antes de filtrar los grupos:
  const effectiveSeason = storeSelectedSeason || uniqueSeasons[0] || '';

  console.log('GalleryView - Filtering with:', {
    selectedSeason: storeSelectedSeason,
    uniqueSeasons,
    effectiveSeason,
    totalGroups: Object.keys(categoryGroups).length
  });

  // Filtrar grupos por temporada y búsqueda
  const filteredGroups = Object.entries(categoryGroups).map(([groupName, products]) => {
    let filteredRows = products;
    
    // Debug log para cada grupo
    console.log(`Filtering group ${groupName}:`, {
      originalProducts: products.length,
      effectiveSeason,
      productsWithSeason: products.filter(row => 
        (row.NUMTEMPORADA || row.numTemporada || row.numtemporada) === effectiveSeason
      ).length
    });
    
    // Filtrar por temporada (siempre aplica)
    if (effectiveSeason) {
      filteredRows = filteredRows.filter(row => {
        const rowSeason = row.NUMTEMPORADA || row.numTemporada || row.numtemporada;
        const matches = rowSeason === effectiveSeason;
        if (!matches && products.length > 0) {
          console.log(`Season mismatch in group ${groupName}:`, {
            rowSeason,
            effectiveSeason,
            matches,
            rowId: row.id || 'no-id'
          });
        }
        return matches;
      });
    }
    
    // Filtrar por búsqueda
    if (searchTerm) {
      filteredRows = filteredRows.filter(row => searchInProduct(row, searchTerm));
    }
    
    const result = {
      id: groupName,
      name: groupName,
      rows: filteredRows,
      foto: filteredRows[0]?.foto?.[0] || '',
      additionalPhotos: filteredRows[0]?.fotoAdicional || []
    };
    
    console.log(`Group ${groupName} result:`, {
      filteredRows: filteredRows.length,
      hasRows: filteredRows.length > 0
    });
    
    return result;
  }).filter(group => group.rows.length > 0);

  const groups = filteredGroups;

  // Ordenar los grupos de manera descendente por nombre
  const sortedGroups = [...groups].sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true, sensitivity: 'base' }));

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
    // Usar solo el primer producto del grupo, igual que en GridView
    const firstProduct = group.rows[0];
    if (!firstProduct) return [];
    if (firstProduct.fotoAdicional && Array.isArray(firstProduct.fotoAdicional)) {
      return firstProduct.fotoAdicional;
    }
    if (firstProduct.fotoAdicional && typeof firstProduct.fotoAdicional === 'string') {
      return firstProduct.fotoAdicional.split(',').map(img => img.trim()).filter(Boolean);
    }
    if (firstProduct['FOTOS ADICIONALES'] && Array.isArray(firstProduct['FOTOS ADICIONALES'])) {
      return firstProduct['FOTOS ADICIONALES'];
    }
    if (firstProduct['FOTOS ADICIONALES'] && typeof firstProduct['FOTOS ADICIONALES'] === 'string') {
      return firstProduct['FOTOS ADICIONALES'].split(',').map(img => img.trim()).filter(Boolean);
    }
    return [];
  };

  return (
    <div className="p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <h1 className="text-xl-standard font-bold text-gray-900">Productos [GALERIA]</h1>
          <span className="text-standard text-gray-500">
            {groups.length} grupos • {groups.reduce((total, group) => total + group.rows.length, 0)} productos
          </span>
          <button
            onClick={toggleAllGroups}
            className="inline-flex items-center px-2 py-1 text-standard font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            {allExpanded ? (
              <>
                <ChevronDoubleDownIcon className="h-3 w-3 mr-1" />
                Contraer Todo
              </>
            ) : (
              <>
                <ChevronDoubleRightIcon className="h-3 w-3 mr-1" />
                Expandir Todo
              </>
            )}
          </button>
          <span className="text-standard text-gray-500">
            {expandedGroups.size} de {groups.length} grupos expandidos
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsAddingColumn(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-standard font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <DocumentPlusIcon className="h-4 w-4 mr-2" />
            Agregar Columna
          </button>
          <button
            onClick={() => setIsAddingProduct(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-standard font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Agregar Producto
          </button>
        </div>
      </div>

      {/* Filtros de Búsqueda y Temporada */}
      <div className="mb-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Caja de Búsqueda */}
            <div className="flex flex-col">
              <label className="text-standard font-medium text-gray-700 mb-1">
                Buscar en todos los campos:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar productos..."
                  className="w-56 px-2 py-1 border border-gray-300 rounded-md text-standard focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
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
                <label className="text-standard font-medium text-gray-700 mb-1">
                  Filtrar por Temporada:
                </label>
                <select
                  value={storeSelectedSeason}
                  onChange={(e) => setSelectedSeason(e.target.value)}
                  className="w-40 px-2 py-1 border border-gray-300 rounded-md text-standard focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  required
                >
                  {uniqueSeasons.map((season) => (
                    <option key={season} value={season}>
                      {season}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Botón de limpiar filtros */}
            {(searchTerm || storeSelectedSeason) && (
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedSeason('');
                  }}
                  className="px-2 py-1 text-standard text-gray-600 hover:text-gray-800 underline"
                >
                  Limpiar todos los filtros
                </button>
              </div>
            )}
          </div>

          {/* Estado de filtros activos */}
          <div className="text-standard text-gray-600">
            {searchTerm && (
              <span className="mr-3">
                Búsqueda: <span className="font-medium">"{searchTerm}"</span>
              </span>
            )}
            {effectiveSeason && (
              <span>
                Temporada: <span className="font-medium">{effectiveSeason}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Product Groups - Grid de 4 columnas que se extiende en toda la pantalla */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {sortedGroups.map((group) => {
          const isExpanded = expandedGroups.has(group.id);
          const representativeImage = getRepresentativeImage(group);
          const additionalImages = getAdditionalImages(group);

          return (
            <div key={group.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              {/* Group Header */}
              <div 
                className="p-2 cursor-pointer hover:bg-gray-50 border-b border-gray-200"
                onClick={() => toggleGroup(group.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {isExpanded ? (
                      <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                    ) : (
                      <ChevronRightIcon className="h-4 w-4 text-gray-500" />
                    )}
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-small font-medium text-gray-900">
                          {group.rows.length} productos
                        </span>
                        {selectedCategory && (
                          <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-small font-medium bg-pink-100 text-pink-800">
                            {selectedCategory}
                          </span>
                        )}
                      </div>
                      <p className="text-small text-gray-600">
                        {group.name}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Group Content: Always show photos, only show details if expanded */}
              <div className="p-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {/* Representative Photo */}
                  <div>
                    <h3 className="text-standard font-medium text-gray-700 mb-2">Foto</h3>
                    {representativeImage ? (
                      <div 
                        className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity border border-black"
                        onClick={() => handleImageClick([representativeImage], 0)}
                      >
                        <img
                          src={representativeImage}
                          alt="Foto representativa"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center border border-black">
                        <span className="text-gray-400 text-small">Sin imagen</span>
                      </div>
                    )}
                  </div>

                  {/* Additional Photos */}
                  <div>
                    <h3 className="text-standard font-medium text-gray-700 mb-2">Fotos Adicionales</h3>
                    <div className="flex space-x-1">
                      {additionalImages.length > 0 ? (
                        additionalImages.map((image, index) => (
                          <div
                            key={index}
                            className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-90 transition-opacity flex-shrink-0 border border-black"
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
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center border border-black">
                          <span className="text-gray-400 text-small">Sin fotos</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Product Details: Only if expanded */}
                {isExpanded && (
                  <div className="mt-3">
                    <h3 className="text-standard font-medium text-gray-700 mb-2">Productos del Grupo</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-1.5">
                      {group.rows.map((product) => (
                        <div key={product.id} className="bg-gray-50 rounded-lg p-1.5 border border-gray-200">
                          <div className="space-y-0.5">
                            {/* Product Information */}
                            <div className="space-y-0.5 text-small">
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
                            <div className="flex justify-end space-x-1 pt-0.5">
                              <button
                                onClick={() => handleEditProduct(product)}
                                className="text-blue-600 hover:text-blue-900 p-0.5"
                                title="Editar producto"
                              >
                                <PencilIcon className="h-3 w-3" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(product.id, group.id)}
                                className="text-red-600 hover:text-red-900 p-0.5"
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
        <div className="text-center py-8">
          <div className="text-gray-400 text-4xl mb-3">📷</div>
          <h3 className="text-large font-medium text-gray-900 mb-1">No hay grupos de productos</h3>
          <p className="text-standard text-gray-500">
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