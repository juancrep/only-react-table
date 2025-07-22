# Services Architecture

Esta carpeta contiene todos los servicios para interactuar con la API de NetSuite y otros servicios externos.

## Estructura

```
services/
├── apiClient.js          # Cliente base de axios para NetSuite y APIs genéricas
├── constants.js          # Constantes de configuración (tablas, campos, acciones)
├── BaseService.js        # Clase base para todos los servicios
├── AuthService.js        # Servicio para autenticación y gestión de tokens
├── UserService.js        # Servicio para gestión de usuarios (CRUD)
├── ProductService.js     # Servicio para gestión de productos
├── ConfigurationService.js # Servicio para opciones de configuración
└── index.js             # Exportaciones centralizadas
```

## Características

### ✅ **Axios Integration**
- Cliente HTTP configurado con interceptores
- Logging automático de requests/responses
- Manejo centralizado de errores
- Timeout configurado (30 segundos)

### ✅ **BaseService Class**
- Funcionalidad CRUD genérica
- Mapeo automático de campos NetSuite ↔ Normalizados
- Validación de campos requeridos
- Manejo de archivos (upload)
- Búsqueda y filtrado

### ✅ **Servicios Especializados**

#### **AuthService** 🔐
- **Autenticación**: `authenticateUser(email, password)`
- **Validación de sesión**: `validateToken(token)`
- **Logout**: `logout(token)`
- **Recuperación de contraseña**: `forgotPassword(email)`
- **Verificación de estado**: `checkUserStatus(email)`
- **Permisos**: `getUserPermissions(userId)`

#### **UserService** 👥
- **CRUD usuarios**: `getUserData()`, `updateUserData()`, `createUser()`, `deleteUser()`
- **Gestión masiva**: `getAllUsers()`, `getActiveUsers()`, `bulkUpdateUsers()`
- **Búsquedas**: `searchUsers(criteria)`, `getUsersByRole(roleId)`
- **Estados**: `toggleUserStatus(userId, active)`
- **Estadísticas**: `getUserStats()`

#### **ProductService** 📦
- CRUD productos, búsquedas, imágenes, importación

#### **ConfigurationService** ⚙️
- Opciones dinámicas (estructuras, tamaños, etc.)

## Integración con NetSuite API

### 🔐 **Autenticación NetSuite**

El `AuthService` está completamente integrado con tu API de NetSuite. Utiliza los siguientes endpoints:

#### **Login**
```javascript
// Request
POST /app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA
Content-Type: application/x-www-form-urlencoded

action=login&login=email@example.com&password=userpassword

// Response
{
  "success": true,
  "user": {
    "id": "123",
    "name": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com",
    "fullName": "Juan Pérez",
    "role": {
      "id": "1",
      "name": "Admin",
      "description": "Administrador del sistema",
      "isAdmin": true,
      "isUser": false
    }
  },
  "token": "mdp_123_1703123456789_abc123_2995",
  "sessionId": "456",
  "expiresAt": "2024-01-15T10:30:00.000Z",
  "message": "Inicio de sesión exitoso"
}
```

#### **Verificar Sesión**
```javascript
// Request
POST /app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA
Content-Type: application/x-www-form-urlencoded

action=verifySession&token=mdp_123_1703123456789_abc123_2995

// Response
{
  "valid": true,
  "user": {
    "id": "123",
    "name": "Juan",
    "lastName": "Pérez",
    "email": "juan@example.com",
    "fullName": "Juan Pérez",
    "role": {
      "id": "1",
      "name": "Admin",
      "description": "Administrador del sistema",
      "isAdmin": true,
      "isUser": false
    }
  },
  "sessionId": "456",
  "expiresAt": "2024-01-15T10:30:00.000Z"
}
```

#### **Logout**
```javascript
// Request
POST /app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA
Content-Type: application/x-www-form-urlencoded

action=logout&token=mdp_123_1703123456789_abc123_2995

// Response
{
  "success": true,
  "message": "Sesión cerrada correctamente"
}
```

#### **Recuperación de Contraseña**
```javascript
// Request
POST /app/site/hosting/scriptlet.nl?script=2995&deploy=1&compid=8019768&ns-at=AAEJ7tMQkKMvPWSH3XrOvOpzfdcKD35NEQq_lj0j9HEMg7hriFA
Content-Type: application/x-www-form-urlencoded

action=forgotPassword&email=juan@example.com

// Response
{
  "success": true,
  "message": "Se ha enviado un correo de recuperación a juan@example.com"
}
```

### 📊 **Estructura de Respuestas NetSuite**

#### **Respuesta Exitosa**
```javascript
{
  success: true,
  user?: object,        // Datos del usuario
  token?: string,       // Token de sesión
  sessionId?: string,   // ID de la sesión
  expiresAt?: string,   // Fecha de expiración
  message?: string,     // Mensaje descriptivo
  valid?: boolean,      // Para validación de tokens
  data?: any           // Datos adicionales
}
```

#### **Respuesta de Error**
```javascript
{
  success: false,
  message: string,      // Mensaje de error
  error?: string        // Error adicional
}
```

### 🔍 **Manejo de Errores NetSuite**

Los errores comunes de NetSuite incluyen:

```javascript
// Usuario no encontrado
{
  success: false,
  message: "Usuario no encontrado"
}

// Contraseña incorrecta
{
  success: false,
  message: "Contraseña incorrecta"
}

// Sesión expirada
{
  valid: false,
  message: "Sesión expirada"
}

// Token inválido
{
  valid: false,
  message: "Sesión no encontrada"
}
```

## Uso

### Importar Servicios

```javascript
// Importar servicios específicos
import { authService, userService, productService, configurationService } from '../services';

// Importar constantes
import { NETSUITE_TABLES, API_ACTIONS, ERROR_MESSAGES } from '../services';

// Importar cliente API
import { netSuiteClient, apiClient } from '../services';
```

### Ejemplo de Uso - Autenticación NetSuite

```javascript
import { authService } from '../services';

// Login con NetSuite
const handleLogin = async (email, password) => {
  const result = await authService.authenticateUser(email, password);
  
  if (result.success) {
    console.log('Usuario autenticado:', result.user);
    console.log('Token de sesión:', result.token);
    console.log('ID de sesión:', result.sessionId);
    console.log('Expira en:', result.expiresAt);
    
    // Guardar en localStorage o store
    localStorage.setItem('token', result.token);
    localStorage.setItem('sessionId', result.sessionId);
    localStorage.setItem('user', JSON.stringify(result.user));
  } else {
    console.error('Error de autenticación:', result.error);
  }
};

// Validar sesión
const validateSession = async (token) => {
  const result = await authService.validateToken(token);
  
  if (result.success && result.valid) {
    console.log('Sesión válida:', result.user);
    return result.user;
  } else {
    console.log('Sesión inválida, redirigir a login');
    localStorage.removeItem('token');
    localStorage.removeItem('sessionId');
    localStorage.removeItem('user');
    return null;
  }
};

// Logout
const handleLogout = async (token) => {
  const result = await authService.logout(token);
  
  if (result.success) {
    console.log('Logout exitoso');
    localStorage.removeItem('token');
    localStorage.removeItem('sessionId');
    localStorage.removeItem('user');
  } else {
    console.error('Error en logout:', result.error);
  }
};

// Recuperar contraseña
const forgotPassword = async (email) => {
  const result = await authService.forgotPassword(email);
  
  if (result.success) {
    console.log('Email de recuperación enviado');
  } else {
    console.error('Error al enviar email:', result.error);
  }
};
```

### Ejemplo de Uso - Gestión de Usuarios

```javascript
import { userService } from '../services';

// Obtener todos los usuarios
const users = await userService.getAllUsers();

// Crear nuevo usuario
const newUser = await userService.createUser({
  name: 'Juan Pérez',
  email: 'juan@empresa.com',
  clave: 'password123',
  apellido: 'Pérez',
  rolId: 'admin_role'
});

// Actualizar usuario
const updatedUser = await userService.updateUserData(userId, {
  name: 'Juan Carlos Pérez',
  email: 'juancarlos@empresa.com'
});

// Buscar usuarios por rol
const adminUsers = await userService.getUsersByRole('admin_role');

// Activar/desactivar usuario
const result = await userService.toggleUserStatus(userId, false);
```

### Ejemplo de Uso - Productos

```javascript
import { productService } from '../services';

// Obtener productos por categoría
const products = await productService.getProductsByCategory('WOMEN');

// Crear nuevo producto
const newProduct = await productService.createProduct({
  nombre: 'Bolso Elegante',
  categoria: 'WOMEN',
  marca: 'Fashion Brand',
  proveedor: 'Supplier Co'
});

// Subir imagen
const imageResult = await productService.uploadProductImage(productId, imageFile);
```

### Ejemplo de Uso - Configuración

```javascript
import { configurationService } from '../services';

// Obtener todas las opciones de configuración
const config = await configurationService.getAllConfigurationOptions();

// Crear nueva estructura
const structure = await configurationService.createStructure({
  nombre: 'Estructura Premium',
  descripcion: 'Estructura de alta calidad'
});
```

## Configuración NetSuite

### Tablas Configuradas

- **USERS**: `customrecord_mdp_tb_usuario`
- **SESSIONS**: `customrecord_mdp_tb_sesion`
- **ROLES**: `customrecord_mdp_tb_rol`
- **PRODUCTS**: `customrecord_mdp_tb_producto`
- **CATEGORIES**: `customrecord_mdp_tb_categoria`
- **BRANDS**: `customrecord_mdp_tb_marca`
- **SUPPLIERS**: `customrecord_mdp_tb_proveedor`
- **STRUCTURES**: `customrecord_mdp_tb_estructura`
- **SIZES**: `customrecord_mdp_tb_tamano`
- **COMPARTMENTS**: `customrecord_mdp_tb_compartimientos`
- **LAPTOP_PORTS**: `customrecord_mdp_tb_porta_laptop`
- **COLORS**: `customrecord_mdp_tb_color`
- **MATERIALS**: `customrecord_mdp_tb_material`

### Campos de Usuario

```javascript
{
  id: 'id',                           // NetSuite internal ID
  name: 'custrecord_mdp_usu_login',   // Login como nombre
  login: 'custrecord_mdp_usu_login',  // Email/login
  clave: 'custrecord_mdp_usu_clave',  // Contraseña
  apellido: 'custrecord_mdp_usu_apellido',
  rolId: 'custrecord_mdp_usu_rol_id',
  activo: 'custrecord_mdp_usu_activo'
}
```

### Campos de Sesión

```javascript
{
  id: 'id',
  name: 'custrecord_mdp_ses_token',           // Token como nombre
  usuId: 'custrecord_mdp_ses_usu_id',         // ID del usuario
  token: 'custrecord_mdp_ses_token',          // Token de sesión
  fechaCreacion: 'custrecord_mdp_ses_fecha_creacion',
  fechaExpiracion: 'custrecord_mdp_ses_fecha_expiracion',
  ipUsuario: 'custrecord_mdp_ses_ip_usuario',
  userAgent: 'custrecord_mdp_ses_user_agent',
  estadoId: 'custrecord_mdp_ses_estado_id',   // 1=ACTIVA, 2=EXPIRADA, 3=CERRADA
  ultimaActividad: 'custrecord_mdp_ses_ultima_actividad'
}
```

### Campos de Producto

```javascript
{
  id: 'id',
  codigoRefProvee: 'custrecord_mdp_pro_cod_ref_provee',
  codigoInterno: 'custrecord_mdp_pro_cod_interno',
  codigoBarras: 'custrecord_mdp_pro_cod_barras',
  sku: 'custrecord_mdp_pro_sku',
  nombre: 'custrecord_mdp_pro_nombre',
  categoria: 'custrecord_mdp_pro_categoria',
  marca: 'custrecord_mdp_pro_marca',
  proveedor: 'custrecord_mdp_pro_proveedor',
  estructura: 'custrecord_mdp_pro_estructura',
  tamano: 'custrecord_mdp_pro_tamano',
  compartimientos: 'custrecord_mdp_pro_compartimientos',
  portaLaptop: 'custrecord_mdp_pro_porta_laptop',
  color: 'custrecord_mdp_pro_color',
  material: 'custrecord_mdp_pro_material',
  foto: 'custrecord_mdp_pro_foto',
  fotosAdicionales: 'custrecord_mdp_pro_fotos_adicionales',
  activo: 'custrecord_mdp_pro_activo'
}
```

## Acciones de API

### 🔐 **Acciones de Autenticación NetSuite**
```javascript
API_ACTIONS = {
  LOGIN: 'login',                    // Iniciar sesión
  VERIFY_SESSION: 'verifySession',   // Verificar sesión
  LOGOUT: 'logout',                  // Cerrar sesión
  FORGOT_PASSWORD: 'forgotPassword'  // Recuperar contraseña
}
```

### 👥 **Acciones de Gestión de Usuarios**
```javascript
API_ACTIONS = {
  GET_USER: 'getUser',
  UPDATE_USER: 'updateUser',
  GET_ALL_USERS: 'getAllUsers',
  CREATE_USER: 'createUser',
  DELETE_USER: 'deleteUser',
  TOGGLE_USER_STATUS: 'toggleUserStatus',
  GET_USERS_BY_ROLE: 'getUsersByRole',
  BULK_UPDATE_USERS: 'bulkUpdateUsers',
  GET_USER_STATS: 'getUserStats'
}
```

## Manejo de Errores

Todos los servicios retornan un objeto con la siguiente estructura:

```javascript
{
  success: boolean,    // true/false
  data?: any,         // Datos de respuesta (si success = true)
  error?: string,     // Mensaje de error (si success = false)
  message?: string,   // Mensaje de NetSuite
  user?: object,      // Para respuestas de usuario
  product?: object,   // Para respuestas de producto
  token?: string,     // Para respuestas de autenticación
  valid?: boolean,    // Para validación de tokens
  sessionId?: string, // ID de sesión
  expiresAt?: string, // Fecha de expiración
  // ... otros campos específicos
}
```

### Mensajes de Error Predefinidos

```javascript
ERROR_MESSAGES = {
  NETWORK_ERROR: 'Error de conexión. Verifica tu conexión a internet.',
  AUTHENTICATION_FAILED: 'Credenciales inválidas',
  USER_INACTIVE: 'Usuario inactivo. Contacta al administrador.',
  REQUIRED_FIELDS: 'Por favor completa todos los campos',
  GENERIC_ERROR: 'Ha ocurrido un error inesperado',
  NOT_FOUND: 'Recurso no encontrado',
  UNAUTHORIZED: 'No tienes permisos para realizar esta acción',
  VALIDATION_ERROR: 'Los datos proporcionados no son válidos'
}
```

## Separación de Responsabilidades

### 🔐 **AuthService**
- **Responsabilidad**: Autenticación y autorización con NetSuite
- **Funciones**: Login, logout, validación de sesiones, recuperación de contraseñas
- **Uso**: En componentes de login, middleware de autenticación, gestión de sesiones
- **Integración**: Directa con API de NetSuite

### 👥 **UserService**
- **Responsabilidad**: Gestión de datos de usuarios
- **Funciones**: CRUD de usuarios, búsquedas, estadísticas, gestión masiva
- **Uso**: En paneles de administración, gestión de usuarios, reportes
- **Integración**: A través de BaseService con NetSuite

### 📦 **ProductService**
- **Responsabilidad**: Gestión de productos
- **Funciones**: CRUD de productos, búsquedas, imágenes, importación
- **Uso**: En catálogos, gestión de inventario, importación de datos
- **Integración**: A través de BaseService con NetSuite

### ⚙️ **ConfigurationService**
- **Responsabilidad**: Opciones de configuración del sistema
- **Funciones**: Gestión de estructuras, tamaños, colores, materiales
- **Uso**: En formularios dinámicos, configuración del sistema
- **Integración**: A través de BaseService con NetSuite

## Extensibilidad

### Crear Nuevo Servicio

```javascript
import BaseService from './BaseService';
import { NETSUITE_TABLES, NETSUITE_FIELDS } from './constants';

class CustomService extends BaseService {
  constructor() {
    super(NETSUITE_TABLES.CUSTOM_TABLE, NETSUITE_FIELDS.CUSTOM_FIELDS);
  }

  // Métodos específicos del servicio
  async customMethod() {
    return await this.makeRequest('customAction');
  }
}

export default new CustomService();
```

### Agregar Nuevas Tablas

1. Agregar tabla en `constants.js`:
```javascript
export const NETSUITE_TABLES = {
  // ... tablas existentes
  CUSTOM_TABLE: 'customrecord_mdp_tb_custom'
};
```

2. Agregar campos en `constants.js`:
```javascript
export const NETSUITE_FIELDS = {
  // ... campos existentes
  CUSTOM_FIELDS: {
    id: 'id',
    nombre: 'custrecord_mdp_custom_nombre',
    // ... otros campos
  }
};
```

3. Crear servicio que extienda `BaseService`

## Logging

Todos los servicios incluyen logging automático:

- **Requests**: Método, URL, datos enviados
- **Responses**: Status, datos recibidos
- **Errors**: Detalles completos del error

Los logs aparecen en la consola del navegador con prefijos como:
- `NetSuite API Request:`
- `AuthService:`
- `UserService:`
- `ProductService:`
- `ConfigurationService:`

## Performance

- **Timeout**: 30 segundos por defecto
- **Interceptores**: Logging sin impacto en performance
- **Singleton**: Una instancia por servicio
- **Caching**: Los servicios pueden implementar cache según necesidad
- **Separación**: Cada servicio maneja solo su responsabilidad específica
- **Sesiones NetSuite**: Gestión automática de sesiones con expiración 