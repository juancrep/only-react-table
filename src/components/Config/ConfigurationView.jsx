import React, { useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { 
  PlusIcon, 
  TrashIcon, 
  PencilIcon,
  FolderIcon,
  SparklesIcon,
  SignalIcon,
  Cog6ToothIcon,
  Square3Stack3DIcon,
  ArrowLeftIcon,
  ClockIcon,
  UsersIcon,
  UserIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';
import ConfigurationTable from './ConfigurationTable';
import ProfileView from './ProfileView';
import AuditView from './AuditView';

const ConfigurationView = () => {
  const { selectedCategory, currentTable } = useStore();
  const [selectedSection, setSelectedSection] = useState('categoria');

  if (!selectedCategory) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-gray-500">Selecciona una categoría para ver la configuración</p>
      </div>
    );
  }

  // Generate dynamic configuration options based on table columns
  const generateDynamicOptions = useMemo(() => {
    console.log('generateDynamicOptions called, currentTable:', currentTable?.name);
    console.log('Columns:', currentTable?.columns?.map(c => ({ name: c.name, type: c.type })));
    
    if (!currentTable?.columns) return [];

    const dynamicOptions = [];
    
    // Only these specific columns should have configuration
    const allowedColumns = [
      'ESTRUCTURA',
      'TAMAÑO', 
      'COMPARTIMIENTOS',
      'PORTA LAPTOP',
      'PORTA TABLET',
      'PORTA CELULAR',
      'ADAPTABLE A BASTÓN',
      'TEMPORALIZACIÓN',
      'DESARROLLO'
    ];
    
    // Columns that already have static configuration (should be excluded from dynamic)
    const staticColumns = [
      'ESTRUCTURA',
      'TAMAÑO', 
      'COMPARTIMIENTOS',
      'PORTA LAPTOP',
      'PORTA TABLET',
      'PORTA CELULAR',
      'ADAPTABLE A BASTÓN',
      'TEMPORALIZACIÓN',
      'DESARROLLO'
    ];
    
    currentTable.columns.forEach(column => {
      // Skip columns that already have static configuration
      if (staticColumns.includes(column.name)) {
        console.log('Skipping column (already has static config):', column.name);
        return;
      }
      
      // Only process specific allowed columns that don't have static config
      if (!allowedColumns.includes(column.name)) {
        console.log('Skipping column (not in allowed list):', column.name);
        return;
      }

      // Map column names to configuration IDs
      const columnMappings = {
        'ESTRUCTURA': 'estructura',
        'TAMAÑO': 'tamaño',
        'COMPARTIMIENTOS': 'compartimientos',
        'PORTA LAPTOP': 'porta-laptop',
        'PORTA TABLET': 'porta-tablet',
        'PORTA CELULAR': 'porta-celular',
        'ADAPTABLE A BASTÓN': 'adaptable-baston',
        'TEMPORALIZACIÓN': 'temporalizacion',
        'DESARROLLO': 'desarrollo'
      };

      const configId = columnMappings[column.name] || column.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
      
      // Determine section based on column name
      let section = 'maintenance';
      if (column.name.includes('PORTA') || column.name.includes('ADAPTABLE')) {
        section = 'devices';
      } else if (column.name.includes('TEMPORALIZACIÓN') || column.name.includes('DESARROLLO')) {
        section = 'timing';
      }

      const option = {
        id: configId,
        name: column.name,
        icon: Cog6ToothIcon,
        description: `Gestionar configuración de ${column.name.toLowerCase()}`,
        color: 'text-gray-600',
        section: section,
        isDynamic: true,
        columnName: column.name
      };
      
      dynamicOptions.push(option);
      console.log('Added dynamic option for allowed column:', option);
    });

    console.log('Total dynamic options for allowed columns:', dynamicOptions.length);
    return dynamicOptions;
  }, [currentTable]);

  const maintenanceOptions = [
    // Mantenimientos principales
    {
      id: 'categoria',
      name: 'Categoría',
      icon: FolderIcon,
      description: 'Gestionar categorías (HANDBAGS, ACCESORIOS)',
      color: 'text-blue-600',
      section: 'maintenance'
    },
    {
      id: 'subcategoria',
      name: 'Subcategoría',
      icon: SparklesIcon,
      description: 'Gestionar subcategorías (CARTERA, MOCHILA, MALETIN, etc.)',
      color: 'text-purple-600',
      section: 'maintenance'
    },
    {
      id: 'uso',
      name: 'Uso',
      icon: SignalIcon,
      description: 'Gestionar tipos de uso (MON, CAS, TRD, ICN, etc.)',
      color: 'text-green-600',
      section: 'maintenance'
    },
    {
      id: 'sub-uso',
      name: 'Sub-uso',
      icon: Cog6ToothIcon,
      description: 'Gestionar sub-tipos de uso (ESTAMPADO, EMBOZADO, etc.)',
      color: 'text-orange-600',
      section: 'maintenance'
    },
    {
      id: 'estructura',
      name: 'Estructura',
      icon: Square3Stack3DIcon,
      description: 'Gestionar estructuras (SATCHEL, BOWLING, HOBO, etc.)',
      color: 'text-indigo-600',
      section: 'maintenance'
    },
    {
      id: 'tamaño',
      name: 'Tamaño',
      icon: Cog6ToothIcon,
      description: 'Gestionar tamaños (GR, MD, CH, MINI, etc.)',
      color: 'text-red-600',
      section: 'maintenance'
    },
    {
      id: 'compartimientos',
      name: 'Compartimientos',
      icon: Cog6ToothIcon,
      description: 'Gestionar compartimientos (1C, 2C, 3C, etc.)',
      color: 'text-teal-600',
      section: 'maintenance'
    },
    // Compatibilidad de dispositivos
    {
      id: 'porta-laptop',
      name: 'Porta Laptop',
      icon: Cog6ToothIcon,
      description: 'Gestionar compatibilidad laptop (C/PL 15.6", C/PL 14")',
      color: 'text-pink-600',
      section: 'devices'
    },
    {
      id: 'porta-tablet',
      name: 'Porta Tablet',
      icon: Cog6ToothIcon,
      description: 'Gestionar compatibilidad tablet (C/TB)',
      color: 'text-blue-600',
      section: 'devices'
    },
    {
      id: 'porta-celular',
      name: 'Porta Celular',
      icon: Cog6ToothIcon,
      description: 'Gestionar compatibilidad celular (C/PC)',
      color: 'text-blue-600',
      section: 'devices'
    },
    {
      id: 'adaptable-baston',
      name: 'Adaptable a Bastón',
      icon: Cog6ToothIcon,
      description: 'Gestionar adaptabilidad a bastón (A/B)',
      color: 'text-blue-600',
      section: 'devices'
    },
    // Temporalización y Desarrollo
    {
      id: 'temporalizacion',
      name: 'Temporalización',
      icon: ClockIcon,
      description: 'Gestionar temporalización (T1, T2, T3, TT)',
      color: 'text-purple-600',
      section: 'timing'
    },
    {
      id: 'desarrollo',
      name: 'Desarrollo',
      icon: UsersIcon,
      description: 'Gestionar personal de desarrollo (ANNA, JOANNA, etc.)',
      color: 'text-green-600',
      section: 'timing'
    },
    // Administración
    {
      id: 'gestion-usuarios',
      name: 'Gestión de Usuarios',
      icon: UsersIcon,
      description: 'Agregar, editar y gestionar usuarios del sistema',
      color: 'text-indigo-600',
      section: 'admin'
    },
    {
      id: 'edicion-perfil',
      name: 'Edición de Perfil',
      icon: UserIcon,
      description: 'Modificar información personal y preferencias',
      color: 'text-indigo-600',
      section: 'admin'
    },
    {
      id: 'auditoria-sistema',
      name: 'Auditoría del Sistema',
      icon: ShieldCheckIcon,
      description: 'Revisar logs y actividad del sistema',
      color: 'text-indigo-600',
      section: 'admin'
    }
  ];

  // Combine static and dynamic options
  const allOptions = [...maintenanceOptions, ...generateDynamicOptions];

  // Group options by section
  const groupedOptions = allOptions.reduce((acc, option) => {
    if (!acc[option.section]) {
      acc[option.section] = [];
    }
    acc[option.section].push(option);
    return acc;
  }, {});

  // Configuration table definitions
  const tableConfigs = {
    categoria: {
      type: 'Categoría',
      title: 'Mantenimiento de Categorías',
      description: 'Gestiona las categorías que se enlazan con los campos de productos',
      dataKey: 'categoria',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activa', label: 'Activa' },
            { value: 'Inactiva', label: 'Inactiva' }
          ],
          required: true
        }
      ]
    },
    subcategoria: {
      type: 'Subcategoría',
      title: 'Mantenimiento de Subcategorías',
      description: 'Gestiona las subcategorías de productos',
      dataKey: 'subcategoria',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activa', label: 'Activa' },
            { value: 'Inactiva', label: 'Inactiva' }
          ],
          required: true
        }
      ]
    },
    uso: {
      type: 'Uso',
      title: 'Mantenimiento de Tipos de Uso',
      description: 'Gestiona los tipos de uso de los productos',
      dataKey: 'uso',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    subUso: {
      type: 'Sub-uso',
      title: 'Mantenimiento de Sub-tipos de Uso',
      description: 'Gestiona los sub-tipos de uso de los productos',
      dataKey: 'subUso',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'sub-uso': {
      type: 'Sub-uso',
      title: 'Mantenimiento de Sub-tipos de Uso',
      description: 'Gestiona los sub-tipos de uso de los productos',
      dataKey: 'subUso',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    estructura: {
      type: 'Estructura',
      title: 'Mantenimiento de Estructuras',
      description: 'Gestiona las estructuras de los productos',
      dataKey: 'estructura',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activa', label: 'Activa' },
            { value: 'Inactiva', label: 'Inactiva' }
          ],
          required: true
        }
      ]
    },
    tamaño: {
      type: 'Tamaño',
      title: 'Mantenimiento de Tamaños',
      description: 'Gestiona los tamaños de los productos',
      dataKey: 'tamaño',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    compartimientos: {
      type: 'Compartimiento',
      title: 'Mantenimiento de Compartimientos',
      description: 'Gestiona los compartimientos de los productos',
      dataKey: 'compartimientos',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    portaLaptop: {
      type: 'Porta Laptop',
      title: 'Mantenimiento de Compatibilidad Laptop',
      description: 'Gestiona la compatibilidad con laptops',
      dataKey: 'portaLaptop',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'porta-laptop': {
      type: 'Porta Laptop',
      title: 'Mantenimiento de Compatibilidad Laptop',
      description: 'Gestiona la compatibilidad con laptops',
      dataKey: 'portaLaptop',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    portaTablet: {
      type: 'Porta Tablet',
      title: 'Mantenimiento de Compatibilidad Tablet',
      description: 'Gestiona la compatibilidad con tablets',
      dataKey: 'portaTablet',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'porta-tablet': {
      type: 'Porta Tablet',
      title: 'Mantenimiento de Compatibilidad Tablet',
      description: 'Gestiona la compatibilidad con tablets',
      dataKey: 'portaTablet',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    portaCelular: {
      type: 'Porta Celular',
      title: 'Mantenimiento de Compatibilidad Celular',
      description: 'Gestiona la compatibilidad con celulares',
      dataKey: 'portaCelular',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'porta-celular': {
      type: 'Porta Celular',
      title: 'Mantenimiento de Compatibilidad Celular',
      description: 'Gestiona la compatibilidad con celulares',
      dataKey: 'portaCelular',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    adaptableBaston: {
      type: 'Adaptable a Bastón',
      title: 'Mantenimiento de Adaptabilidad a Bastón',
      description: 'Gestiona la adaptabilidad a bastón',
      dataKey: 'adaptableBaston',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'adaptable-baston': {
      type: 'Adaptable a Bastón',
      title: 'Mantenimiento de Adaptabilidad a Bastón',
      description: 'Gestiona la adaptabilidad a bastón',
      dataKey: 'adaptableBaston',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    temporalizacion: {
      type: 'Temporalización',
      title: 'Mantenimiento de Temporalización',
      description: 'Gestiona los tiempos de temporalización',
      dataKey: 'temporalizacion',
      columns: [
        { key: 'name', label: 'Código', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    desarrollo: {
      type: 'Desarrollo',
      title: 'Mantenimiento de Personal de Desarrollo',
      description: 'Gestiona el personal de desarrollo',
      dataKey: 'desarrollo',
      columns: [
        { key: 'name', label: 'Nombre', required: true },
        { key: 'description', label: 'Descripción', required: true },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    usuarios: {
      type: 'Usuario',
      title: 'Gestión de Usuarios',
      description: 'Agregar, editar y gestionar usuarios del sistema',
      dataKey: 'usuarios',
      columns: [
        { key: 'name', label: 'Usuario', required: true },
        { key: 'email', label: 'Email', type: 'email', required: true },
        { 
          key: 'role', 
          label: 'Rol', 
          type: 'select',
          options: [
            { value: 'Administrador', label: 'Administrador' },
            { value: 'Editor', label: 'Editor' },
            { value: 'Lector', label: 'Lector' }
          ],
          required: true
        },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    },
    'gestion-usuarios': {
      type: 'Usuario',
      title: 'Gestión de Usuarios',
      description: 'Agregar, editar y gestionar usuarios del sistema',
      dataKey: 'usuarios',
      columns: [
        { key: 'name', label: 'Usuario', required: true },
        { key: 'email', label: 'Email', type: 'email', required: true },
        { 
          key: 'role', 
          label: 'Rol', 
          type: 'select',
          options: [
            { value: 'Administrador', label: 'Administrador' },
            { value: 'Editor', label: 'Editor' },
            { value: 'Lector', label: 'Lector' }
          ],
          required: true
        },
        { 
          key: 'status', 
          label: 'Estado', 
          type: 'select',
          options: [
            { value: 'Activo', label: 'Activo' },
            { value: 'Inactivo', label: 'Inactivo' }
          ],
          required: true
        }
      ]
    }
  };

  // Generate dynamic table configurations for new columns
  const generateDynamicTableConfigs = useMemo(() => {
    const dynamicConfigs = {};
    
    generateDynamicOptions.forEach(option => {
      if (option.isDynamic) {
        dynamicConfigs[option.id] = {
          type: option.name,
          title: `Mantenimiento de ${option.name}`,
          description: `Gestiona la configuración de ${option.name.toLowerCase()}`,
          dataKey: option.id,
          columns: [
            { key: 'name', label: 'Nombre', required: true },
            { key: 'description', label: 'Descripción', required: true },
            { 
              key: 'status', 
              label: 'Estado', 
              type: 'select',
              options: [
                { value: 'Activo', label: 'Activo' },
                { value: 'Inactivo', label: 'Inactivo' }
              ],
              required: true
            }
          ]
        };
      }
    });
    
    return dynamicConfigs;
  }, [generateDynamicOptions]);

  // Combine static and dynamic table configurations
  const allTableConfigs = { ...tableConfigs, ...generateDynamicTableConfigs };

  const renderMainContent = () => {
    // Special cases
    if (selectedSection === 'edicion-perfil') {
      return <ProfileView />;
    }
    
    if (selectedSection === 'auditoria-sistema') {
      return <AuditView />;
    }

    // Table configurations (static and dynamic)
    const config = allTableConfigs[selectedSection];
    if (config) {
      return <ConfigurationTable {...config} />;
    }

    // Default case
    return (
      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Mantenimiento de {allOptions.find(opt => opt.id === selectedSection)?.name}
          </h1>
          <p className="text-gray-600">
            {allOptions.find(opt => opt.id === selectedSection)?.description}
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-gray-500 text-center py-8">
            Configuración en desarrollo para {allOptions.find(opt => opt.id === selectedSection)?.name}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Configuración
          </h2>
          <p className="text-xs text-gray-500">
            C/PL 14")
          </p>
        </div>

        <div className="flex-1 overflow-y-auto">
          <nav className="p-4 space-y-6">
            {/* Mantenimientos */}
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                Mantenimientos
              </h3>
              <div className="space-y-1">
                {allOptions
                  .filter(option => option.section === 'maintenance')
                  .map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setSelectedSection(option.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          selectedSection === option.id
                            ? 'bg-blue-50 border border-blue-200'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${option.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            selectedSection === option.id ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {option.name}
                          </p>
                          <p className={`text-xs ${
                            selectedSection === option.id ? 'text-blue-700' : 'text-gray-500'
                          }`}>
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Compatibilidad de Dispositivos */}
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                Compatibilidad de Dispositivos
              </h3>
              <div className="space-y-1">
                {allOptions
                  .filter(option => option.section === 'devices')
                  .map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setSelectedSection(option.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          selectedSection === option.id
                            ? 'bg-blue-50 border border-blue-200'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${option.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            selectedSection === option.id ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {option.name}
                          </p>
                          <p className={`text-xs ${
                            selectedSection === option.id ? 'text-blue-700' : 'text-gray-500'
                          }`}>
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Temporalización y Desarrollo */}
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                Temporalización y Desarrollo
              </h3>
              <div className="space-y-1">
                {allOptions
                  .filter(option => option.section === 'timing')
                  .map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setSelectedSection(option.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          selectedSection === option.id
                            ? 'bg-blue-50 border border-blue-200'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${option.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            selectedSection === option.id ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {option.name}
                          </p>
                          <p className={`text-xs ${
                            selectedSection === option.id ? 'text-blue-700' : 'text-gray-500'
                          }`}>
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>

            {/* Administración */}
            <div>
              <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-3">
                Administración
              </h3>
              <div className="space-y-1">
                {allOptions
                  .filter(option => option.section === 'admin')
                  .map((option) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={option.id}
                        onClick={() => setSelectedSection(option.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg text-left transition-colors ${
                          selectedSection === option.id
                            ? 'bg-blue-50 border border-blue-200'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <Icon className={`h-5 w-5 ${option.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            selectedSection === option.id ? 'text-blue-900' : 'text-gray-900'
                          }`}>
                            {option.name}
                          </p>
                          <p className={`text-xs ${
                            selectedSection === option.id ? 'text-blue-700' : 'text-gray-500'
                          }`}>
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-gray-50">
        <div className="p-6">
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
};

export default ConfigurationView; 