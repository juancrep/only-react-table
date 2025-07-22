import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  EyeIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  DocumentPlusIcon,
  ChevronDoubleDownIcon,
  ChevronDoubleRightIcon
} from '@heroicons/react/24/outline';

const GridView = () => {
  const {
    productsByCategory,
    productsLoading,
    productsError,
    selectedCategory,
    selectedRows,
    toggleRowSelection,
    selectAllRows,
    clearRowSelection,
    setEditingRow,
    setEditingGroup,
    setIsAddingProduct,
    setIsAddingColumn,
    openImageViewer,
    deleteRow
  } = useStore();

  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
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
  const filteredGroups = Object.entries(categoryGroups).map(([groupName, products]) => ({
    id: groupName,
    name: groupName,
    rows: products,
    foto: products[0]?.foto?.[0] || '',
    additionalPhotos: products[0]?.fotoAdicional || []
  }));
  const allRows = filteredGroups.flatMap(group => group.rows);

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
  const filteredGroupsBySeasonAndSearch = filteredGroups.map(group => {
    let filteredRows = group.rows;
    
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
      ...group,
      rows: filteredRows
    };
  }).filter(group => group.rows.length > 0);

  console.log('Filtered Groups:', filteredGroupsBySeasonAndSearch.length, 'All Rows:', allRows.length);

  const handleSort = (columnId) => {
    if (sortColumn === columnId) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnId);
      setSortDirection('asc');
    }
  };

  const toggleGroupExpansion = (groupId) => {
    const newExpanded = new Set(expandedGroups);
    if (newExpanded.has(groupId)) {
      newExpanded.delete(groupId);
    } else {
      newExpanded.add(groupId);
    }
    setExpandedGroups(newExpanded);
  };

  const expandAllGroups = () => {
    setExpandedGroups(new Set(filteredGroupsBySeasonAndSearch.map(group => group.id)));
  };

  const collapseAllGroups = () => {
    setExpandedGroups(new Set());
  };

  const sortedRows = [...allRows].sort((a, b) => {
    if (!sortColumn) return 0;
    
    const aValue = a[sortColumn];
    const bValue = b[sortColumn];
    
    if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleEditRow = (row) => {
    setEditingRow(row);
  };

  const handleEditGroup = (group) => {
    setEditingGroup(group);
  };

  const handleDeleteRow = (rowId, groupId) => {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      deleteRow(currentTable.id, groupId, rowId);
    }
  };

  const handleViewImages = (images) => {
    if (images && images.length > 0) {
      openImageViewer(Array.isArray(images) ? images : [images], 0);
    }
  };

  const isAllSelected = allRows.length > 0 && allRows.every(row => selectedRows.has(row.id));
  const isIndeterminate = selectedRows.size > 0 && selectedRows.size < allRows.length;

  const renderImageCell = (imageUrl, additionalImages, columnName) => {
    if (!imageUrl) return '-';
    
    // Si es la columna FOTO, mostrar una sola imagen
    if (columnName === 'FOTO') {
      return (
        <div className="flex items-center justify-center">
          <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black">
            <img
              src={imageUrl}
              alt="Foto principal"
              className="w-full h-full object-cover"
              onClick={() => handleViewImages([imageUrl])}
              title="Haz clic para ver imagen completa"
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      );
    }
    
    // Si es la columna FOTOS ADICIONALES, mostrar carrusel
    if (columnName === 'FOTOS ADICIONALES') {
      const images = additionalImages ? [imageUrl, ...additionalImages.split(',').map(img => img.trim())].filter(Boolean) : [imageUrl];
      
      return (
        <div className="flex items-center space-x-1">
          {images.slice(0, 4).map((img, index) => (
            <div key={index} className="relative group">
              <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black">
                <img
                  src={img}
                  alt={`Foto adicional ${index + 1}`}
                  className="w-full h-full object-cover"
                  onClick={() => handleViewImages(images)}
                  title="Haz clic para ver carrusel de fotos"
                  style={{ cursor: 'pointer' }}
                />
              </div>
              {index === 3 && images.length > 4 && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">+{images.length - 4}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      );
    }
    
    // Para otras columnas de imagen, mostrar imagen simple
    return (
      <div className="flex items-center justify-center">
        <img
          src={imageUrl}
          alt="Imagen"
          className="w-12 h-12 object-cover rounded border border-black cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => handleViewImages([imageUrl])}
          title="Haz clic para ver imagen completa"
        />
      </div>
    );
  };

  // Función para renderizar colores hexadecimales como círculos
  const renderColorCircle = (colorValue) => {
    if (!colorValue || colorValue === '-') return '-';
    
    // Validar que sea un color hexadecimal válido
    const hexColor = colorValue.startsWith('#') ? colorValue : `#${colorValue}`;
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    
    if (!hexRegex.test(hexColor)) return colorValue;
    
    return (
      <div className="flex items-center justify-center">
        <div 
          className="w-12 h-12 rounded shadow-sm"
          style={{ backgroundColor: hexColor }}
          title={`Color: ${hexColor}`}
        />
      </div>
    );
  };

  // Definir columnas fijas
  const fixedColumns = ['GRUPO', 'FOTO', 'FOTOS ADICIONALES'];
  // Detectar columnas dinámicas a partir de los productos
  const firstGroupWithRows = filteredGroups.find(g => g.rows && g.rows.length > 0);
  const allColumns = firstGroupWithRows ? Object.keys(firstGroupWithRows.rows[0]) : [];
  // Eliminar columnas no deseadas
  const columnsToRemove = ['ID', 'id', 'NAME', 'name', 'GRUPO', 'grupo', 'FOTO', 'foto', 'FOTOADICIONAL', 'fotoadicional', 'fotoAdicional', 'FotoAdicional'];
  const dynamicColumns = allColumns.filter(col => !fixedColumns.includes(col) && !columnsToRemove.includes(col));

  // Ordenar los grupos de manera descendente por nombre
  const filteredGroupsSorted = [...filteredGroupsBySeasonAndSearch].sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true, sensitivity: 'base' }));

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-bold text-gray-900">
            Productos
          </h2>
          <button
            onClick={expandedGroups.size === filteredGroupsBySeasonAndSearch.length ? collapseAllGroups : expandAllGroups}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
          >
            {expandedGroups.size === filteredGroupsBySeasonAndSearch.length ? (
              <>
                <ChevronDoubleDownIcon className="h-4 w-4 mr-2" />
                Contraer Todo
              </>
            ) : (
              <>
                <ChevronRightIcon className="h-4 w-4 mr-2" />
                Expandir Todo
              </>
            )}
          </button>
          <span className="text-sm text-gray-500">
            {expandedGroups.size} de {filteredGroupsBySeasonAndSearch.length} grupos expandidos
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsAddingColumn(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <DocumentPlusIcon className="h-4 w-4 mr-2" />
            Agregar Columna
          </button>
          <button
            onClick={() => setIsAddingProduct(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <PlusIcon className="h-4 w-4 mr-2" />
            Agregar Producto
          </button>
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

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {allColumns.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No hay productos para mostrar en esta categoría.</p>
          </div>
        ) : (
          <table className="min-w-full bg-white border border-gray-200 rounded-lg">
            <thead className="bg-black">
              <tr>
                <th className="px-4 py-3 text-left w-12 border border-gray-200"></th>
                <th className="px-4 py-3 text-left w-12 border border-gray-200"></th>
                {/* Encabezados fijos */}
                {fixedColumns.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border border-gray-200"
                  >
                    {column}
                  </th>
                ))}
                {/* Encabezados dinámicos */}
                {dynamicColumns.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider border border-gray-200"
                  >
                    {column.toLowerCase() === 'proveedor' ? 'DESARROLLO' : column}
                  </th>
                ))}
                <th className="px-4 py-3 text-left text-xs font-medium text-white uppercase tracking-wider w-24 border border-gray-200">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredGroupsSorted.map((group) => (
                <React.Fragment key={group.id}>
                  {/* Fila de grupo */}
                  <tr className="bg-gray-50 hover:bg-gray-100">
                    <td className="px-4 py-3 border border-gray-200">
                      <input
                        type="checkbox"
                        checked={group.rows.every(row => selectedRows.has(row.id))}
                        ref={(input) => {
                          if (input) {
                            const checked = group.rows.every(row => selectedRows.has(row.id));
                            const indeterminate = group.rows.some(row => selectedRows.has(row.id)) && !checked;
                            input.indeterminate = indeterminate;
                          }
                        }}
                        onChange={() => {
                          const allSelected = group.rows.every(row => selectedRows.has(row.id));
                          if (allSelected) {
                            group.rows.forEach(row => toggleRowSelection(row.id));
                          } else {
                            group.rows.forEach(row => {
                              if (!selectedRows.has(row.id)) {
                                toggleRowSelection(row.id);
                              }
                            });
                          }
                        }}
                        className="rounded border-gray-300"
                      />
                    </td>
                    <td className="px-4 py-3 border border-gray-200">
                      <button
                        onClick={() => toggleGroupExpansion(group.id)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        {expandedGroups.has(group.id) ? (
                          <ChevronDownIcon className="h-4 w-4" />
                        ) : (
                          <ChevronRightIcon className="h-4 w-4" />
                        )}
                      </button>
                    </td>
                    {/* Columnas fijas en la fila de grupo */}
                    <td className="px-4 py-3 text-xs text-gray-900 border border-gray-200 font-medium">
                      <div className="flex flex-col">
                        <span>{group.name}</span>
                        <span className="text-[11px] text-gray-500 font-normal mt-1 flex items-center gap-1">
                          {group.rows.length} <span>productos</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-900 border border-gray-200">
                      <div className="flex items-center justify-center">
                        <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black">
                          <img
                            src={group.foto}
                            alt="Foto representativa del grupo"
                            className="w-full h-full object-cover"
                            style={{ cursor: 'pointer' }}
                            onClick={() => openImageViewer([group.foto], 0)}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-900 border border-gray-200">
                      <div className="flex items-center space-x-1">
                        {group.additionalPhotos?.slice(0, 4).map((img, index) => (
                          <div key={index} className="relative group">
                            <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black">
                              <img
                                src={img}
                                alt={`Foto adicional ${index + 1}`}
                                className="w-full h-full object-cover"
                                style={{ cursor: 'pointer' }}
                                onClick={() => openImageViewer(group.additionalPhotos, index)}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                    {/* Columnas dinámicas vacías en la fila de grupo */}
                    {dynamicColumns.map((column) => (
                      <td key={column} className="px-4 py-3 text-xs text-gray-900 border border-gray-200"></td>
                    ))}
                    <td className="px-4 py-3 text-xs border border-gray-200">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setEditingGroup(group)}
                          className="text-purple-600 hover:text-purple-800"
                          title="Editar grupo"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Filas hijas (productos) */}
                  {expandedGroups.has(group.id) && group.rows.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 border border-gray-200">
                        <input
                          type="checkbox"
                          checked={selectedRows.has(row.id)}
                          onChange={() => toggleRowSelection(row.id)}
                          className="rounded border-gray-300"
                        />
                      </td>
                      <td className="px-4 py-3 border border-gray-200"></td>
                      {/* Columnas fijas vacías en la fila hija */}
                      {fixedColumns.map((column) => (
                        <td key={column} className="px-4 py-3 text-xs text-gray-900 border border-gray-200"></td>
                      ))}
                      {/* Columnas dinámicas con datos en la fila hija */}
                      {dynamicColumns.map((column) => {
                        let value = row[column] || '-';
                        
                        // Mapeo especial para campos específicos
                        if (column.toLowerCase() === 'proveedor') {
                          value = row['desarrollo'] || row['DESARROLLO'] || '-';
                        } else if (column.toLowerCase() === 'categoria') {
                          value = row['categoria'] || row['Categoria'] || row['CATEGORIA'] || row['category'] || '-';
                        } else if (column.toLowerCase() === 'subcategoria') {
                          value = row['subcategoria'] || row['subCategoria'] || row['SubCategoria'] || row['SUBCATEGORIA'] || row['subcategory'] || '-';
                        }
                        
                        // Debug logging para categoria y subCategoria
                        if (column.toLowerCase() === 'categoria' || column.toLowerCase() === 'subcategoria') {
                          console.log(`Row ${row.id} - ${column}:`, {
                            originalValue: row[column],
                            finalValue: value,
                            hasData: value && value !== '-',
                            rowKeys: Object.keys(row),
                            searchedKeys: column.toLowerCase() === 'categoria' 
                              ? ['categoria', 'Categoria', 'CATEGORIA', 'category']
                              : ['subcategoria', 'subCategoria', 'SubCategoria', 'SUBCATEGORIA', 'subcategory']
                          });
                        }
                        
                        return (
                          <td key={column} className="px-4 py-3 text-xs text-gray-900 border border-gray-200">
                            {column.toLowerCase() === 'color propuesto' || column.toLowerCase() === 'colorpropuesto' 
                              ? renderColorCircle(value) 
                              : value
                            }
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-xs border border-gray-200">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingRow(row)}
                            className="text-purple-600 hover:text-purple-800"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteRow(row.id, group.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Eliminar"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default GridView; 