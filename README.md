# Sistema MDP - React Airtable

Sistema de gestión de productos retail con integración de Airtable.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

### Build
```bash
npm run build
```

### Preview del Build
```bash
npm run preview
```

### Prueba del Build de Producción

1. **Ejecutar build:**
   ```bash
   npm run build
   ```

2. **Iniciar servidor de preview:**
   ```bash
   npm run preview
   ```

3. **Acceder a la aplicación:**
   - URL: `http://localhost:4173`
   - Para debug: `http://localhost:4173?debug=true`

## Solución de Problemas

### Limpiar Datos de la Aplicación

Si experimentas problemas con la aplicación, puedes limpiar los datos almacenados:

1. **Abrir las herramientas de desarrollador** (F12)
2. **Ir a la pestaña Application/Storage**
3. **Buscar la clave `mdp-app-state`**
4. **Eliminarla** para resetear el estado de la aplicación
5. **Recargar la página**

#### Datos de Prueba

La aplicación incluye datos de muestra que deberían cargarse automáticamente:

- **Tabla:** Productos de muestra
- **Grupos:** 14 grupos de productos
- **Categorías:** WOMEN, DNA, MEN, MULTICATEGORIA
- **Productos:** ~50 productos de ejemplo

## 🆕 Funcionalidad de Configuración Dinámica

### Configuración Automática de Columnas

Cuando agregas una nueva columna a la tabla de productos, automáticamente se crea una opción de configuración correspondiente:

#### Cómo Funciona:

1. **Agregar Columna:**
   - Ve a la vista de productos
   - Haz clic en "Agregar Columna"
   - Define el nombre y tipo de columna

2. **Configuración Automática:**
   - Si la columna es de tipo "select" con opciones, se genera automáticamente:
     - Una opción en el menú de configuración
     - Una tabla de mantenimiento para gestionar las opciones
     - Datos de configuración iniciales

3. **Ubicación en Configuración:**
   - **Mantenimientos:** Columnas generales de productos
   - **Dispositivos:** Columnas relacionadas con compatibilidad (PORTA LAPTOP, etc.)
   - **Temporalización:** Columnas de tiempo y desarrollo

#### Ejemplo de Uso:

```javascript
// Al agregar una columna como:
{
  name: 'NUEVA_CATEGORIA',
  type: 'select',
  options: ['OPCION1', 'OPCION2', 'OPCION3']
}

// Automáticamente se crea:
// - Opción en configuración: "NUEVA_CATEGORIA"
// - Tabla de mantenimiento con opciones
// - Datos iniciales en el store
```

#### Columnas Excluidas:

Las siguientes columnas no generan configuraciones automáticas:
- GRUPO
- FOTO
- FOTOS ADICIONALES
- COD. REF. PROVEE.
- CODIGO INTERNO NEG
- CODIGO DE BARRAS
- SKU
- NOMBRE

### Estructura de Archivos

```
dist/
├── index.html      # Página principal
├── index.js        # JavaScript principal
├── index.css       # Estilos CSS
└── vite.svg        # Icono
```

### Configuración

- **Vite:** Configurado para generar nombres fijos (index.js, index.css)
- **Zustand:** Persistencia en localStorage
- **React Router:** Hash-based routing
- **Tailwind CSS:** Estilos y componentes

### Características

- ✅ Vista de Grid y Galería
- ✅ CRUD completo de productos
- ✅ Configuraciones del sistema
- ✅ **Configuración dinámica automática** 🆕
- ✅ Autenticación simulada
- ✅ Persistencia de datos
- ✅ Responsive design
- ✅ Debug mode para producción
