import React, { useState, useEffect } from 'react';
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
  ChevronDoubleRightIcon,
  ArrowDownTrayIcon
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
    deleteRow,
    selectedSeason: storeSelectedSeason
  } = useStore();

  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [sortColumn, setSortColumn] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  // Calcula uniqueSeasons antes del useState
  const categoryGroups = productsByCategory[selectedCategory] || {};
  const filteredGroups = Object.entries(categoryGroups).map(([groupName, products]) => ({
    id: groupName,
    name: groupName,
    rows: products,
    foto: products[0]?.foto?.[0] || '',
    additionalPhotos: products[0]?.fotoAdicional || []
  }));
  const allRows = filteredGroups.flatMap(group => group.rows);
  const uniqueSeasons = [...new Set(allRows.map(row => row.NUMTEMPORADA || row.numTemporada || row.numtemporada).filter(Boolean))].sort();

  // Inicializa selectedSeason SOLO con el valor del store (no cambia si uniqueSeasons cambia)
  const [searchTerm, setSearchTerm] = useState('');

  // Verificar que selectedRows se inicialice correctamente
  useEffect(() => {
    if (selectedRows && !(selectedRows instanceof Set)) {
      clearRowSelection();
    }
  }, [selectedRows, clearRowSelection]);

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
  
  // Función para convertir camelCase a texto legible
  const formatColumnName = (columnName) => {
    // Si ya está todo en mayúsculas, no lo toques
    if (columnName === columnName.toUpperCase()) return columnName;
    // Si tiene guion bajo, sepáralo
    if (columnName.includes('_')) return columnName.replace(/_/g, ' ').toUpperCase();
    // Si es camelCase, sepáralo
    return columnName.replace(/([A-Z])/g, ' $1').toUpperCase().trim();
  };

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

  // Filtrar grupos por temporada y búsqueda
  const filteredGroupsBySeasonAndSearch = filteredGroups.map(group => {
    let filteredRows = group.rows;
    
    // Filtrar por temporada (siempre aplica)
    if (effectiveSeason) {
      filteredRows = filteredRows.filter(row => 
        (row.NUMTEMPORADA || row.numTemporada || row.numtemporada) === effectiveSeason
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

  // Función para obtener el valor de la columna COLOR (3 primeros caracteres de COLOR FINAL)
  const getColorValue = (row) => {
    const colorFinal = row['COLOR FINAL'] || row['colorFinal'] || row['color_final'] || '';
    if (!colorFinal || colorFinal === '-') return '-';
    return colorFinal.substring(0, 3).toUpperCase();
  };

  // Función para insertar la columna COLOR después de ADAPTABLE A BASTÓN
  const insertColorColumnAfterAdaptable = (columns) => {
    const adaptableIndex = columns.findIndex(col => 
      col.toLowerCase().includes('adaptable') || 
      col.toLowerCase().includes('bastón') || 
      col.toLowerCase().includes('baston')
    );
    
    if (adaptableIndex !== -1) {
      // Insertar COLOR después de ADAPTABLE A BASTÓN
      const newColumns = [...columns];
      newColumns.splice(adaptableIndex + 1, 0, 'COLOR');
      return newColumns;
    }
    
    // Si no encuentra ADAPTABLE A BASTÓN, agregar COLOR al final
    return [...columns, 'COLOR'];
  };

  // Aplicar la inserción de la columna COLOR
  const dynamicColumnsWithColor = insertColorColumnAfterAdaptable(dynamicColumns);

  // Función para exportar a CSV
  const exportToCSV = () => {
    // Preparar los datos para exportar
    const csvData = [];
    
    // Agregar encabezados
    const headers = [
      'GRUPO',
      'COD. REF. PROVEE.',
      'CODIGO INTERNO NEG',
      'CODIGO DE BARRAS',
      'SKU',
      'MARCA',
      'CATEGORIA',
      'SUBCATEGORÍA',
      'USO',
      'SUB-USO',
      'TENDENCIA',
      'TEXTURA',
      'EVENTO',
      'FAMILIA',
      'MODELO (NOMBRE COMÚN)',
      'ESTRUCTURA',
      'MATERIAL',
      'COLOR',
      'TALLA',
      'PRECIO',
      'DESCRIPCIÓN'
    ];
    
    // Agregar columnas dinámicas (excluyendo COLOR que ya está en headers)
    const additionalHeaders = dynamicColumnsWithColor
      .filter(col => col !== 'COLOR')
      .map(col => formatColumnName(col));
    
    const allHeaders = [...headers, ...additionalHeaders];
    csvData.push(allHeaders);
    
    // Agregar datos de cada fila
    filteredGroupsSorted.forEach(group => {
      group.rows.forEach(row => {
        const rowData = [
          group.name, // GRUPO
          row['COD. REF. PROVEE.'] || row.codRefProvee || '',
          row['CODIGO INTERNO NEG'] || row.codigoInterno || '',
          row['CODIGO DE BARRAS'] || row.codigoBarras || '',
          row.SKU || row.sku || '',
          row.MARCA || row.marca || '',
          row.CATEGORIA || row.categoria || '',
          row['SUBCATEGORÍA'] || row.subcategoria || '',
          row.USO || row.uso || '',
          row['SUB-USO'] || row.subUso || '',
          row.TENDENCIA || row.tendencia || '',
          row.TEXTURA || row.textura || '',
          row.EVENTO || row.evento || '',
          row.FAMILIA || row.familia || '',
          row['MODELO (NOMBRE COMÚN)'] || row.modelo || '',
          row.ESTRUCTURA || row.estructura || '',
          row.MATERIAL || row.material || '',
          getColorValue(row), // COLOR (3 primeros caracteres de COLOR FINAL)
          row.TALLA || row.talla || '',
          row.PRECIO || row.precio || '',
          row.DESCRIPCIÓN || row.descripcion || ''
        ];
        
        // Agregar datos de columnas dinámicas
        dynamicColumnsWithColor
          .filter(col => col !== 'COLOR')
          .forEach(col => {
            let value = row[col] || '';
            
            // Mapeo especial para campos específicos
            if (col.toLowerCase() === 'proveedor') {
              value = row['desarrollo'] || row['DESARROLLO'] || '';
            } else if (col.toLowerCase() === 'categoria') {
              value = row['categoria'] || row['Categoria'] || row['CATEGORIA'] || row['category'] || '';
            } else if (col.toLowerCase() === 'subcategoria') {
              value = row['subcategoria'] || row['subCategoria'] || row['SubCategoria'] || row['SUBCATEGORIA'] || row['subcategory'] || '';
            }
            
            rowData.push(value);
          });
        
        csvData.push(rowData);
      });
    });
    
    // Convertir a CSV
    const csvContent = csvData.map(row => 
      row.map(cell => {
        // Escapar comillas y envolver en comillas si contiene comas o saltos de línea
        const escaped = String(cell).replace(/"/g, '""');
        if (escaped.includes(',') || escaped.includes('\n') || escaped.includes('"')) {
          return `"${escaped}"`;
        }
        return escaped;
      }).join(',')
    ).join('\n');
    
    // Crear y descargar el archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `productos_${selectedCategory}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Función para exportar solo las filas seleccionadas a CSV
  const exportSelectedRowsToCSV = () => {
    if (selectedRows.size === 0) {
      alert('Selecciona al menos un producto para exportar');
      return;
    }

    // Preparar los datos para exportar
    const csvData = [];
    
    // Agregar encabezados
    const headers = [
      'GRUPO',
      'COD. REF. PROVEE.',
      'CODIGO INTERNO NEG',
      'CODIGO DE BARRAS',
      'SKU',
      'MARCA',
      'CATEGORIA',
      'SUBCATEGORÍA',
      'USO',
      'SUB-USO',
      'TENDENCIA',
      'TEXTURA',
      'EVENTO',
      'FAMILIA',
      'MODELO (NOMBRE COMÚN)',
      'ESTRUCTURA',
      'MATERIAL',
      'COLOR',
      'TALLA',
      'PRECIO',
      'DESCRIPCIÓN'
    ];
    
    // Agregar columnas dinámicas (excluyendo COLOR que ya está en headers)
    const additionalHeaders = dynamicColumnsWithColor
      .filter(col => col !== 'COLOR')
      .map(col => formatColumnName(col));
    
    const allHeaders = [...headers, ...additionalHeaders];
    csvData.push(allHeaders);
    
    // Agregar datos solo de las filas seleccionadas
    filteredGroupsSorted.forEach(group => {
      group.rows.forEach(row => {
        if (selectedRows.has(row.id)) {
          const rowData = [
            group.name, // GRUPO
            row['COD. REF. PROVEE.'] || row.codRefProvee || '',
            row['CODIGO INTERNO NEG'] || row.codigoInterno || '',
            row['CODIGO DE BARRAS'] || row.codigoBarras || '',
            row.SKU || row.sku || '',
            row.MARCA || row.marca || '',
            row.CATEGORIA || row.categoria || '',
            row['SUBCATEGORÍA'] || row.subcategoria || '',
            row.USO || row.uso || '',
            row['SUB-USO'] || row.subUso || '',
            row.TENDENCIA || row.tendencia || '',
            row.TEXTURA || row.textura || '',
            row.EVENTO || row.evento || '',
            row.FAMILIA || row.familia || '',
            row['MODELO (NOMBRE COMÚN)'] || row.modelo || '',
            row.ESTRUCTURA || row.estructura || '',
            row.MATERIAL || row.material || '',
            getColorValue(row), // COLOR (3 primeros caracteres de COLOR FINAL)
            row.TALLA || row.talla || '',
            row.PRECIO || row.precio || '',
            row.DESCRIPCIÓN || row.descripcion || ''
          ];
          
          // Agregar datos de columnas dinámicas
          dynamicColumnsWithColor
            .filter(col => col !== 'COLOR')
            .forEach(col => {
              let value = row[col] || '';
              
              // Mapeo especial para campos específicos
              if (col.toLowerCase() === 'proveedor') {
                value = row['desarrollo'] || row['DESARROLLO'] || '';
              } else if (col.toLowerCase() === 'categoria') {
                value = row['categoria'] || row['Categoria'] || row['CATEGORIA'] || row['category'] || '';
              } else if (col.toLowerCase() === 'subcategoria') {
                value = row['subcategoria'] || row['subCategoria'] || row['SubCategoria'] || row['SUBCATEGORIA'] || row['subcategory'] || '';
              }
              
              rowData.push(value);
            });
          
          csvData.push(rowData);
        }
      });
    });
    
    // Convertir a CSV
    const csvContent = csvData.map(row => 
      row.map(cell => {
        // Escapar comillas y envolver en comillas si contiene comas o saltos de línea
        const escaped = String(cell).replace(/"/g, '""');
        if (escaped.includes(',') || escaped.includes('\n') || escaped.includes('"')) {
          return `"${escaped}"`;
        }
        return escaped;
      }).join(',')
    ).join('\n');
    
    // Crear y descargar el archivo
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `productos_seleccionados_${selectedCategory}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Función temporal para limpiar el estado de selectedRows
  const clearSelectedRowsState = () => {
    clearRowSelection();
    // También limpiar del localStorage si es necesario
    localStorage.removeItem('mdp-app-state');
  };

  // Ordenar los grupos de manera descendente por nombre
  const filteredGroupsSorted = [...filteredGroupsBySeasonAndSearch].sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true, sensitivity: 'base' }));

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl-standard font-bold text-gray-900">
            Productos [GRID]
          </h2>
          <span className="text-standard text-gray-500">
            {filteredGroupsBySeasonAndSearch.length} grupos • {filteredGroupsBySeasonAndSearch.reduce((total, group) => total + group.rows.length, 0)} productos
          </span>
          {/* Eliminar botón expandir/contraer todo y contador de grupos expandidos aquí */}
        </div>
        <div className="flex items-center space-x-2">
          {selectedRows && selectedRows.size > 0 && (
            <>
              <span className="text-standard text-gray-500 px-2">
                {selectedRows.size} seleccionado{selectedRows.size !== 1 ? 's' : ''}
              </span>
              <button
                onClick={exportSelectedRowsToCSV}
                className="inline-flex items-center px-4 py-2 border border-transparent text-standard font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                Exportar Seleccionados
              </button>
              <button
                onClick={clearRowSelection}
                className="inline-flex items-center px-3 py-2 border border-gray-300 text-standard font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
              >
                Limpiar
              </button>
            </>
          )}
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
                  onChange={e => useStore.getState().setSelectedSeason(e.target.value)}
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
                    useStore.getState().setSelectedSeason('');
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

      {/* Table */}
      <div className="flex-1 overflow-auto">
        {allColumns.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">No hay productos para mostrar en esta categoría.</p>
          </div>
        ) : (
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
            <thead className="bg-gradient-to-r from-purple-700 via-purple-800 to-blue-900">
              <tr>
                <th className="px-4 py-4 text-left w-12 border-r border-purple-300/50">
                  <div className="flex items-center justify-center">
                    <input
                      type="checkbox"
                      checked={isAllSelected}
                      ref={(input) => {
                        if (input) {
                          input.indeterminate = isIndeterminate;
                        }
                      }}
                      onChange={() => {
                        if (isAllSelected) {
                          clearRowSelection();
                        } else {
                          selectAllRows(allRows.map(row => row.id));
                        }
                      }}
                      className="rounded border-purple-300 bg-purple-50 text-purple-600 focus:ring-purple-500"
                    />
                  </div>
                </th>
                {/* Encabezados fijos */}
                {fixedColumns.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-4 text-left text-standard font-semibold text-white uppercase tracking-wider border-r border-purple-300/50 relative group"
                  >
                    <div className="flex items-center space-x-2">
                      <span className="font-bold">{formatColumnName(column)}</span>
                      {column === 'GRUPO' && (
                        <div className="w-2 h-2 bg-purple-200 rounded-full opacity-80"></div>
                      )}
                      {column === 'FOTO' && (
                        <div className="w-2 h-2 bg-purple-200 rounded-full opacity-80"></div>
                      )}
                      {column === 'FOTOS ADICIONALES' && (
                        <div className="w-2 h-2 bg-purple-200 rounded-full opacity-80"></div>
                      )}
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-300 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </th>
                ))}
                {/* Encabezados dinámicos */}
                {dynamicColumnsWithColor.map((column) => (
                  <th
                    key={column}
                    className="px-4 py-4 text-left text-standard font-semibold text-white uppercase tracking-wider border-r border-purple-300/50 relative group cursor-pointer hover:bg-purple-500/60 transition-colors duration-200"
                    onClick={() => handleSort(column)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">
                        {column === 'COLOR' ? 'COLOR' : formatColumnName(column)}
                      </span>
                      <div className="flex flex-col">
                        {sortColumn === column && (
                          <div className="w-3 h-3">
                            {sortDirection === 'asc' ? (
                              <svg className="w-3 h-3 text-purple-200" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              <svg className="w-3 h-3 text-purple-200" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-300 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </th>
                ))}
                <th className="px-4 py-4 text-left text-standard font-semibold text-white uppercase tracking-wider w-24 relative group">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold">Acciones</span>
                    <div className="w-2 h-2 bg-purple-200 rounded-full opacity-80"></div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-300 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-100">
              {filteredGroupsSorted.map((group) => (
                <React.Fragment key={group.id}>
                  {group.rows.map((row, rowIndex) => (
                    <tr key={row.id} className="hover:bg-purple-50/50 transition-colors duration-150 border-b border-purple-100/50">
                      {/* Checkbox solo en la primera fila del grupo */}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 border-r border-purple-100/50" rowSpan={group.rows.length}>
                          <div className="flex items-center justify-center">
                            <input
                              type="checkbox"
                              checked={group.rows.every(r => selectedRows.has(r.id))}
                              ref={(input) => {
                                if (input) {
                                  const checked = group.rows.every(r => selectedRows.has(r.id));
                                  const indeterminate = group.rows.some(r => selectedRows.has(r.id)) && !checked;
                                  input.indeterminate = indeterminate;
                                }
                              }}
                              onChange={() => {
                                const allSelected = group.rows.every(r => selectedRows.has(r.id));
                                if (allSelected) {
                                  group.rows.forEach(r => toggleRowSelection(r.id));
                                } else {
                                  group.rows.forEach(r => {
                                    if (!selectedRows.has(r.id)) {
                                      toggleRowSelection(r.id);
                                    }
                                  });
                                }
                              }}
                              className="rounded border-purple-300 bg-purple-50 text-purple-600 focus:ring-purple-500 focus:ring-2"
                            />
                          </div>
                        </td>
                      )}
                      {/* GRUPO */}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 text-standard text-gray-900 border-r border-purple-100/50 font-medium bg-purple-25/30" rowSpan={group.rows.length}>
                          <div className="flex flex-col">
                            <span className="font-semibold text-purple-900">{group.name}</span>
                            <span className="text-small text-purple-600 font-normal mt-1 flex items-center gap-1">
                              {group.rows.length} <span>productos</span>
                            </span>
                          </div>
                        </td>
                      )}
                      {/* FOTO */}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 text-standard text-gray-900 border-r border-purple-100/50" rowSpan={group.rows.length}>
                          <div className="flex items-center justify-center">
                            <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black shadow-sm hover:shadow-md transition-shadow duration-200">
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
                      )}
                      {/* FOTOS ADICIONALES */}
                      {rowIndex === 0 && (
                        <td className="px-4 py-3 text-standard text-gray-900 border-r border-purple-100/50" rowSpan={group.rows.length}>
                          <div className="flex items-center space-x-1">
                            {group.additionalPhotos?.slice(0, 4).map((img, index) => (
                              <div key={index} className="relative group">
                                <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center border border-black shadow-sm hover:shadow-md transition-shadow duration-200">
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
                      )}
                      {/* Columnas dinámicas con datos en la fila hija */}
                      {dynamicColumnsWithColor.map((column) => {
                        let value = row[column] || '-';
                        
                        // Mapeo especial para campos específicos
                        if (column.toLowerCase() === 'proveedor') {
                          value = row['desarrollo'] || row['DESARROLLO'] || '-';
                        } else if (column.toLowerCase() === 'categoria') {
                          value = row['categoria'] || row['Categoria'] || row['CATEGORIA'] || row['category'] || '-';
                        } else if (column.toLowerCase() === 'subcategoria') {
                          value = row['subcategoria'] || row['subCategoria'] || row['SubCategoria'] || row['SUBCATEGORIA'] || row['subcategory'] || '-';
                        } else if (column === 'COLOR') {
                          // Columna especial COLOR: obtener los 3 primeros caracteres de COLOR FINAL
                          value = getColorValue(row);
                        }
                        
                        return (
                          <td key={column} className="px-4 py-3 text-standard text-gray-700 border-r border-purple-100/50 hover:bg-purple-25/30 transition-colors duration-150">
                            {column.toLowerCase() === 'color propuesto' || column.toLowerCase() === 'colorpropuesto' 
                              ? renderColorCircle(value) 
                              : column === 'COLOR'
                              ? <span className="font-bold text-purple-700 bg-purple-50 px-2 py-1 rounded">{value}</span>
                              : <span className="font-medium">{value}</span>
                            }
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-standard border-r border-purple-100/50">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingRow(row)}
                            className="p-1.5 text-purple-600 hover:text-purple-800 hover:bg-purple-100 rounded-md transition-all duration-200"
                            title="Editar"
                          >
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteRow(row.id, group.id)}
                            className="p-1.5 text-red-600 hover:text-red-800 hover:bg-red-100 rounded-md transition-all duration-200"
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