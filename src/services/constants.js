// NetSuite Configuration Constants

// API URL
export const NETSUITE_API_URL = 'https://8019768.extforms.netsuite.com/app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA';

// Table Names
export const NETSUITE_TABLES = {
  USERS: 'customrecord_mdp_tb_usuario',
  PRODUCTS: 'customrecord_mdp_tb_producto',
  CATEGORIES: 'customrecord_mdp_tb_categoria',
  MAIN_CATEGORY: 'customrecord_mdp_tb_categoria_principal', // Categoría Principal
  BRANDS: 'customrecord_mdp_tb_marca',
  SUPPLIERS: 'customrecord_mdp_tb_proveedor',
  STRUCTURES: 'customrecord_mdp_tb_estructura',
  SIZES: 'customrecord_mdp_tb_tamano',
  COMPARTMENTS: 'customrecord_mdp_tb_compartimientos',
  LAPTOP_PORTS: 'customrecord_mdp_tb_porta_laptop',
  COLORS: 'customrecord_mdp_tb_color',
  MATERIALS: 'customrecord_mdp_tb_material',
  ROLES: 'customrecord_mdp_tb_rol'
};

// Field Mappings for each table
export const NETSUITE_FIELDS = {
  // User fields
  USERS: {
    id: 'id', // NetSuite internal ID
    name: 'custrecord_mdp_usu_login', // Login field as name
    login: 'custrecord_mdp_usu_login', // Email/login field
    clave: 'custrecord_mdp_usu_clave', // Password field
    apellido: 'custrecord_mdp_usu_apellido', // Last name field
    rolId: 'custrecord_mdp_usu_rol_id', // Role ID field
    activo: 'custrecord_mdp_usu_activo' // Active status field
  },

  // Product fields
  PRODUCTS: {
    id: 'id',
    codigoRefProvee: 'custrecord_mdp_pro_cod_ref_provee',
    codigoInterno: 'custrecord_mdp_pro_cod_interno',
    codigoBarras: 'custrecord_mdp_pro_cod_barras',
    sku: 'custrecord_mdp_pro_sku',
    nombre: 'custrecord_mdp_pro_nombre',
    categoria: 'custrecord_mdp_pro_categoria',
    marca: 'custrecord_mdp_pro_marca',
    desarrollo: 'custrecord_mdp_desarrollo_id',
    estructura: 'custrecord_mdp_pro_estructura',
    tamano: 'custrecord_mdp_pro_tamano',
    compartimientos: 'custrecord_mdp_pro_compartimientos',
    portaLaptop: 'custrecord_mdp_pro_porta_laptop',
    color: 'custrecord_mdp_pro_color',
    material: 'custrecord_mdp_pro_material',
    foto: 'custrecord_mdp_pro_foto',
    fotosAdicionales: 'custrecord_mdp_pro_fotos_adicionales',
    activo: 'custrecord_mdp_pro_activo'
  },

  // Category fields
  CATEGORIES: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_cat_descripcion',
    activo: 'custrecord_mdp_cat_activo'
  },

  // Main Category fields (Categoria Principal)
  MAIN_CATEGORY: {
    id: 'internalid',
    name: 'name',
    descripcion: 'custrecord_cateprincipal_descripcion',
    icono: 'custrecord_cateprincipal_icono',
    estilo: 'custrecord_cateprincipal_estilo',
    activo: 'custrecord_cateprincipal_activo',
    created: 'created'
  },

  // Brand fields
  BRANDS: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_mar_descripcion',
    activo: 'custrecord_mdp_mar_activo'
  },

  // Supplier fields
  SUPPLIERS: {
    id: 'id',
    nombre: 'name',
    codigo: 'custrecord_mdp_prov_codigo',
    activo: 'custrecord_mdp_prov_activo'
  },

  // Structure fields
  STRUCTURES: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_est_descripcion',
    activo: 'custrecord_mdp_est_activo'
  },

  // Size fields
  SIZES: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_tam_descripcion',
    activo: 'custrecord_mdp_tam_activo'
  },

  // Compartment fields
  COMPARTMENTS: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_com_descripcion',
    activo: 'custrecord_mdp_com_activo'
  },

  // Laptop port fields
  LAPTOP_PORTS: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_pl_descripcion',
    activo: 'custrecord_mdp_pl_activo'
  },

  // Color fields
  COLORS: {
    id: 'id',
    nombre: 'name',
    codigo: 'custrecord_mdp_col_codigo',
    activo: 'custrecord_mdp_col_activo'
  },

  // Material fields
  MATERIALS: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_mat_descripcion',
    activo: 'custrecord_mdp_mat_activo'
  },

  // Role fields
  ROLES: {
    id: 'id',
    nombre: 'name',
    descripcion: 'custrecord_mdp_rol_descripcion',
    permisos: 'custrecord_mdp_rol_permisos',
    activo: 'custrecord_mdp_rol_activo'
  }
};

// API Actions
export const API_ACTIONS = {
  // Authentication actions (matching NetSuite exactly)
  LOGIN: 'login',
  VERIFY_SESSION: 'verifySession',
  LOGOUT: 'logout',
  FORGOT_PASSWORD: 'forgotPassword',

  // User management actions
  GET_USER: 'getUser',
  UPDATE_USER: 'updateUser',
  GET_ALL_USERS: 'getAllUsers',
  CREATE_USER: 'createUser',
  DELETE_USER: 'deleteUser',
  TOGGLE_USER_STATUS: 'toggleUserStatus',
  GET_USERS_BY_ROLE: 'getUsersByRole',
  BULK_UPDATE_USERS: 'bulkUpdateUsers',
  GET_USER_STATS: 'getUserStats',

  // Product actions
  GET_PRODUCTS: 'getProducts',
  GET_PRODUCT: 'getProduct',
  CREATE_PRODUCT: 'createProduct',
  UPDATE_PRODUCT: 'updateProduct',
  DELETE_PRODUCT: 'deleteProduct',
  SEARCH_PRODUCTS: 'searchProducts',

  // Category actions
  GET_CATEGORIES: 'getCategories',
  GET_CATEGORY: 'getCategory',
  CREATE_CATEGORY: 'createCategory',
  UPDATE_CATEGORY: 'updateCategory',
  DELETE_CATEGORY: 'deleteCategory',

  // Main Category actions (Categoria Principal)
  GET_MAIN_CATEGORIES: 'getMainCategories',
  GET_MAIN_CATEGORY: 'getMainCategory',

  // Brand actions
  GET_BRANDS: 'getBrands',
  GET_BRAND: 'getBrand',
  CREATE_BRAND: 'createBrand',
  UPDATE_BRAND: 'updateBrand',
  DELETE_BRAND: 'deleteBrand',

  // Supplier actions
  GET_SUPPLIERS: 'getSuppliers',
  GET_SUPPLIER: 'getSupplier',
  CREATE_SUPPLIER: 'createSupplier',
  UPDATE_SUPPLIER: 'updateSupplier',
  DELETE_SUPPLIER: 'deleteSupplier',

  // Configuration actions
  GET_STRUCTURES: 'getStructures',
  GET_SIZES: 'getSizes',
  GET_COMPARTMENTS: 'getCompartments',
  GET_LAPTOP_PORTS: 'getLaptopPorts',
  GET_COLORS: 'getColors',
  GET_MATERIALS: 'getMaterials',
  GET_ROLES: 'getRoles'
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifica tu conexión a internet.',
  AUTHENTICATION_FAILED: 'Credenciales inválidas',
  USER_INACTIVE: 'Usuario inactivo. Contacta al administrador.',
  REQUIRED_FIELDS: 'Por favor completa todos los campos',
  GENERIC_ERROR: 'Ha ocurrido un error inesperado',
  NOT_FOUND: 'Recurso no encontrado',
  UNAUTHORIZED: 'No tienes permisos para realizar esta acción',
  VALIDATION_ERROR: 'Los datos proporcionados no son válidos'
};

// Main Category Styles Mapping (NetSuite → Tailwind CSS)
export const CATEGORY_STYLES = {
  'danger': 'bg-red-500',
  'info': 'bg-blue-500',
  'success': 'bg-green-500',
  'warning': 'bg-yellow-500',
  'default': 'bg-gray-500',
  'primary': 'bg-purple-500',
  'secondary': 'bg-indigo-500'
};

// Main Category Icons Mapping (FontAwesome → Emoji)
export const CATEGORY_ICONS = {
  'fa-solid fa-bag-shopping': '👜',
  'fa-solid fa-dna': '🧬',
  'fa-solid fa-person': '👨',
  'fa-solid fa-layer-group': '🛍️',
  'fa-solid fa-shopping-bag': '🛍️',
  'fa-solid fa-user': '👤',
  'fa-solid fa-users': '👥',
  'fa-solid fa-box': '📦',
  'fa-solid fa-tag': '🏷️',
  'fa-solid fa-heart': '❤️',
  'fa-solid fa-star': '⭐',
  'fa-solid fa-gem': '💎',
  'fa-solid fa-crown': '👑',
  'fa-solid fa-fire': '🔥',
  'fa-solid fa-bolt': '⚡'
};

// Default Category Data (based on real NetSuite data)
export const DEFAULT_CATEGORIES = [
  {
    id: 1,
    value: 'WOMEN',
    label: 'WOMEN - Línea para mujeres.',
    description: 'Línea para mujeres.',
    icon: 'fa-solid fa-bag-shopping',
    active: true,
    color: 'bg-red-500',
    disabled: false,
    style: 'danger',
    createdAt: '2025-10-07T11:13:00.000Z'
  },
  {
    id: 2,
    value: 'DNA',
    label: 'DNA - Línea DNA.',
    description: 'Línea DNA.',
    icon: 'fa-solid fa-dna',
    active: false,
    color: 'bg-blue-500',
    disabled: true,
    style: 'info',
    createdAt: '2025-10-07T11:13:00.000Z'
  },
  {
    id: 3,
    value: 'MEN',
    label: 'MEN - Línea para varones.',
    description: 'Línea para varones.',
    icon: 'fa-solid fa-person',
    active: false,
    color: 'bg-green-500',
    disabled: true,
    style: 'success',
    createdAt: '2025-10-07T11:13:00.000Z'
  },
  {
    id: 4,
    value: 'MULTICATEGORIA',
    label: 'MULTICATEGORIA - Línea multicategoría.',
    description: 'Línea multicategoría.',
    icon: 'fa-solid fa-layer-group',
    active: false,
    color: 'bg-yellow-500',
    disabled: true,
    style: 'warning',
    createdAt: '2025-10-07T11:14:00.000Z'
  }
];