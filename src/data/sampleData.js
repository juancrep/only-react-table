export const sampleColumns = [
  {
    id: 'group',
    name: 'GRUPO',
    type: 'text'
  },
  {
    id: 'photo',
    name: 'FOTO',
    type: 'image'
  },
  {
    id: 'additionalPhotos',
    name: 'FOTOS ADICIONALES',
    type: 'image'
  },
  {
    id: 'supplierRefCode',
    name: 'COD. REF. PROVEE.',
    type: 'text'
  },
  {
    id: 'internalCode',
    name: 'CODIGO INTERNO NEG',
    type: 'text'
  },
  {
    id: 'barcode',
    name: 'CODIGO DE BARRAS',
    type: 'text'
  },
  {
    id: 'sku',
    name: 'SKU',
    type: 'text'
  },
  {
    id: 'brand',
    name: 'MARCA',
    type: 'text'
  },
  {
    id: 'category',
    name: 'CATEGORIA',
    type: 'select',
    options: ['WOMEN', 'DNA', 'MEN', 'MULTICATEGORIA']
  },
  {
    id: 'subcategory',
    name: 'SUBCATEGORÍA',
    type: 'select',
    options: ['CARTERA', 'MONEDERO', 'BILLETERA', 'TOTE', 'SATCHEL', 'BOLSO', 'MOCHILA', 'RIÑONERA', 'MALETA', 'BANDOLERA', 'CLUTCH']
  },
  {
    id: 'usage',
    name: 'USO',
    type: 'select',
    options: ['CAS', 'ICN', 'ELEGANTE', 'CASUAL', 'FORMAL']
  },
  {
    id: 'subUsage',
    name: 'SUB-USO',
    type: 'select',
    options: ['COL', 'BASICO', 'PREMIUM', 'LIMITADO']
  },
  {
    id: 'trend',
    name: 'TENDENCIA',
    type: 'select',
    options: ['LOGOMANÍA', 'MINIMALISTA', 'VINTAGE', 'MODERNO', 'CLÁSICO']
  },
  {
    id: 'texture',
    name: 'TEXTURA',
    type: 'select',
    options: ['GRANULADO + LISO', 'GRANULADO', 'LISO', 'TEXTURADO', 'SUAVE']
  },
  {
    id: 'event',
    name: 'EVENTO',
    type: 'text'
  },
  {
    id: 'family',
    name: 'FAMILIA',
    type: 'text'
  },
  {
    id: 'model',
    name: 'MODELO (NOMBRE COMÚN)',
    type: 'text'
  },
  {
    id: 'structure',
    name: 'ESTRUCTURA',
    type: 'select',
    options: ['TOTE', 'SATCHEL', 'C/TRJ', 'CIERRE BROCHE', 'CROSSBODY', 'SHOULDER', 'BACKPACK']
  },
  {
    id: 'material',
    name: 'MATERIAL',
    type: 'text'
  },
  {
    id: 'color',
    name: 'COLOR',
    type: 'text'
  },
  {
    id: 'size',
    name: 'TALLA',
    type: 'text'
  },
  {
    id: 'price',
    name: 'PRECIO',
    type: 'number'
  },
  {
    id: 'description',
    name: 'DESCRIPCIÓN',
    type: 'text'
  }
];

export const sampleGroups = [
  {
    id: 'G_1',
    name: 'G_1',
    description: 'Colección de bolsos tote elegantes para mujer',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row1_1',
        groupId: 'G_1',
        'GRUPO': 'G_1',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF001',
        'CODIGO INTERNO NEG': 'INT001',
        'CODIGO DE BARRAS': '1234567890123',
        'SKU': 'SKU001',
        'MARCA': 'Luxury Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'CARTERA',
        'USO': 'ELEGANTE',
        'SUB-USO': 'PREMIUM',
        'TENDENCIA': 'CLÁSICO',
        'TEXTURA': 'LISO',
        'EVENTO': 'Formal',
        'FAMILIA': 'Carteras',
        'MODELO (NOMBRE COMÚN)': 'Cartera Elegante Premium',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Cuero genuino',
        'COLOR': 'Negro',
        'TALLA': 'M',
        'PRECIO': 299.99,
        'DESCRIPCIÓN': 'Cartera elegante de cuero genuino, perfecta para ocasiones formales'
      },
      {
        id: 'row1_2',
        groupId: 'G_1',
        'GRUPO': 'G_1',
        'FOTO': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'COD. REF. PROVEE.': 'REF002',
        'CODIGO INTERNO NEG': 'INT002',
        'CODIGO DE BARRAS': '1234567890124',
        'SKU': 'SKU002',
        'MARCA': 'Premium Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'CARTERA',
        'USO': 'ELEGANTE',
        'SUB-USO': 'PREMIUM',
        'TENDENCIA': 'CLÁSICO',
        'TEXTURA': 'GRANULADO + LISO',
        'EVENTO': 'Formal',
        'FAMILIA': 'Carteras',
        'MODELO (NOMBRE COMÚN)': 'Cartera Premium Clásica',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Cuero premium',
        'COLOR': 'Marrón',
        'TALLA': 'L',
        'PRECIO': 399.99,
        'DESCRIPCIÓN': 'Cartera premium de cuero con textura granulada y lisa'
      }
    ]
  },
  {
    id: 'G_2',
    name: 'G_2',
    description: 'Colección de bolsos satchel con logo icónico',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row2_1',
        groupId: 'G_2',
        'GRUPO': 'G_2',
        'FOTO': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'COD. REF. PROVEE.': 'REF003',
        'CODIGO INTERNO NEG': 'INT003',
        'CODIGO DE BARRAS': '1234567890125',
        'SKU': 'SKU003',
        'MARCA': 'Iconic Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'SATCHEL',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'LOGOMANÍA',
        'TEXTURA': 'GRANULADO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Satchels',
        'MODELO (NOMBRE COMÚN)': 'Satchel Iconic Logo',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Canvas',
        'COLOR': 'Beige',
        'TALLA': 'M',
        'PRECIO': 199.99,
        'DESCRIPCIÓN': 'Satchel casual con logo icónico, perfecto para uso diario'
      },
      {
        id: 'row2_2',
        groupId: 'G_2',
        'GRUPO': 'G_2',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF004',
        'CODIGO INTERNO NEG': 'INT004',
        'CODIGO DE BARRAS': '1234567890126',
        'SKU': 'SKU004',
        'MARCA': 'Iconic Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'SATCHEL',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'LOGOMANÍA',
        'TEXTURA': 'GRANULADO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Satchels',
        'MODELO (NOMBRE COMÚN)': 'Satchel Iconic Classic',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Canvas',
        'COLOR': 'Negro',
        'TALLA': 'L',
        'PRECIO': 189.99,
        'DESCRIPCIÓN': 'Satchel clásico con logo icónico en color negro'
      },
      {
        id: 'row2_3',
        groupId: 'G_2',
        'GRUPO': 'G_2',
        'FOTO': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'COD. REF. PROVEE.': 'REF005',
        'CODIGO INTERNO NEG': 'INT005',
        'CODIGO DE BARRAS': '1234567890127',
        'SKU': 'SKU005',
        'MARCA': 'Iconic Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'SATCHEL',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'LOGOMANÍA',
        'TEXTURA': 'GRANULADO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Satchels',
        'MODELO (NOMBRE COMÚN)': 'Satchel Iconic Modern',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Canvas',
        'COLOR': 'Azul',
        'TALLA': 'S',
        'PRECIO': 179.99,
        'DESCRIPCIÓN': 'Satchel moderno con logo icónico en color azul'
      },
      {
        id: 'row2_4',
        groupId: 'G_2',
        'GRUPO': 'G_2',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF006',
        'CODIGO INTERNO NEG': 'INT006',
        'CODIGO DE BARRAS': '1234567890128',
        'SKU': 'SKU006',
        'MARCA': 'Iconic Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'SATCHEL',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'LOGOMANÍA',
        'TEXTURA': 'GRANULADO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Satchels',
        'MODELO (NOMBRE COMÚN)': 'Satchel Iconic Vintage',
        'ESTRUCTURA': 'SATCHEL',
        'MATERIAL': 'Canvas',
        'COLOR': 'Marrón',
        'TALLA': 'M',
        'PRECIO': 169.99,
        'DESCRIPCIÓN': 'Satchel vintage con logo icónico en color marrón'
      }
    ]
  },
  {
    id: 'G_3',
    name: 'G_3',
    description: 'Colección de bolsos bloom con diseño floral',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row3_1',
        groupId: 'G_3',
        'GRUPO': 'G_3',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF007',
        'CODIGO INTERNO NEG': 'INT007',
        'CODIGO DE BARRAS': '1234567890129',
        'SKU': 'SKU007',
        'MARCA': 'Bloom Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BOLSO',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MINIMALISTA',
        'TEXTURA': 'LISO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Bolsos',
        'MODELO (NOMBRE COMÚN)': 'Bolso Bloom Floral',
        'ESTRUCTURA': 'TOTE',
        'MATERIAL': 'Algodón',
        'COLOR': 'Rosa',
        'TALLA': 'M',
        'PRECIO': 89.99,
        'DESCRIPCIÓN': 'Bolso bloom con diseño floral minimalista'
      },
      {
        id: 'row3_2',
        groupId: 'G_3',
        'GRUPO': 'G_3',
        'FOTO': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'COD. REF. PROVEE.': 'REF008',
        'CODIGO INTERNO NEG': 'INT008',
        'CODIGO DE BARRAS': '1234567890130',
        'SKU': 'SKU008',
        'MARCA': 'Bloom Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BOLSO',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MINIMALISTA',
        'TEXTURA': 'LISO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Bolsos',
        'MODELO (NOMBRE COMÚN)': 'Bolso Bloom Spring',
        'ESTRUCTURA': 'TOTE',
        'MATERIAL': 'Algodón',
        'COLOR': 'Verde',
        'TALLA': 'L',
        'PRECIO': 79.99,
        'DESCRIPCIÓN': 'Bolso bloom con diseño floral primaveral'
      }
    ]
  },
  {
    id: 'G_4',
    name: 'G_4',
    description: 'Colección de mochilas deportivas',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row4_1',
        groupId: 'G_4',
        'GRUPO': 'G_4',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF009',
        'CODIGO INTERNO NEG': 'INT009',
        'CODIGO DE BARRAS': '1234567890131',
        'SKU': 'SKU009',
        'MARCA': 'Sport Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'MOCHILA',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MODERNO',
        'TEXTURA': 'TEXTURADO',
        'EVENTO': 'Deportivo',
        'FAMILIA': 'Mochilas',
        'MODELO (NOMBRE COMÚN)': 'Mochila Sport Active',
        'ESTRUCTURA': 'BACKPACK',
        'MATERIAL': 'Nylon',
        'COLOR': 'Negro',
        'TALLA': 'L',
        'PRECIO': 129.99,
        'DESCRIPCIÓN': 'Mochila deportiva moderna para actividades físicas'
      },
      {
        id: 'row4_2',
        groupId: 'G_4',
        'GRUPO': 'G_4',
        'FOTO': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'COD. REF. PROVEE.': 'REF010',
        'CODIGO INTERNO NEG': 'INT010',
        'CODIGO DE BARRAS': '1234567890132',
        'SKU': 'SKU010',
        'MARCA': 'Sport Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'MOCHILA',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MODERNO',
        'TEXTURA': 'TEXTURADO',
        'EVENTO': 'Deportivo',
        'FAMILIA': 'Mochilas',
        'MODELO (NOMBRE COMÚN)': 'Mochila Sport Light',
        'ESTRUCTURA': 'BACKPACK',
        'MATERIAL': 'Nylon',
        'COLOR': 'Azul',
        'TALLA': 'M',
        'PRECIO': 119.99,
        'DESCRIPCIÓN': 'Mochila deportiva ligera para actividades al aire libre'
      }
    ]
  },
  {
    id: 'G_5',
    name: 'G_5',
    description: 'Colección de carteras crossbody',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row5_1',
        groupId: 'G_5',
        'GRUPO': 'G_5',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF011',
        'CODIGO INTERNO NEG': 'INT011',
        'CODIGO DE BARRAS': '1234567890133',
        'SKU': 'SKU011',
        'MARCA': 'Cross Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BANDOLERA',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'VINTAGE',
        'TEXTURA': 'SUAVE',
        'EVENTO': 'Casual',
        'FAMILIA': 'Crossbody',
        'MODELO (NOMBRE COMÚN)': 'Crossbody Vintage',
        'ESTRUCTURA': 'CROSSBODY',
        'MATERIAL': 'Cuero suave',
        'COLOR': 'Marrón',
        'TALLA': 'S',
        'PRECIO': 149.99,
        'DESCRIPCIÓN': 'Cartera crossbody con estilo vintage'
      }
    ]
  },
  {
    id: 'G_6',
    name: 'G_6',
    description: 'Colección de clutches elegantes',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row6_1',
        groupId: 'G_6',
        'GRUPO': 'G_6',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF012',
        'CODIGO INTERNO NEG': 'INT012',
        'CODIGO DE BARRAS': '1234567890134',
        'SKU': 'SKU012',
        'MARCA': 'Elegant Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'CLUTCH',
        'USO': 'ELEGANTE',
        'SUB-USO': 'PREMIUM',
        'TENDENCIA': 'CLÁSICO',
        'TEXTURA': 'LISO',
        'EVENTO': 'Formal',
        'FAMILIA': 'Clutches',
        'MODELO (NOMBRE COMÚN)': 'Clutch Elegante Premium',
        'ESTRUCTURA': 'CIERRE BROCHE',
        'MATERIAL': 'Cuero premium',
        'COLOR': 'Negro',
        'TALLA': 'S',
        'PRECIO': 199.99,
        'DESCRIPCIÓN': 'Clutch elegante premium para ocasiones especiales'
      }
    ]
  },
  {
    id: 'G_7',
    name: 'G_7',
    description: 'Colección de monederos compactos',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row7_1',
        groupId: 'G_7',
        'GRUPO': 'G_7',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF013',
        'CODIGO INTERNO NEG': 'INT013',
        'CODIGO DE BARRAS': '1234567890135',
        'SKU': 'SKU013',
        'MARCA': 'Compact Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'MONEDERO',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MINIMALISTA',
        'TEXTURA': 'LISO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Monederos',
        'MODELO (NOMBRE COMÚN)': 'Monedero Compacto',
        'ESTRUCTURA': 'C/TRJ',
        'MATERIAL': 'Cuero',
        'COLOR': 'Negro',
        'TALLA': 'XS',
        'PRECIO': 49.99,
        'DESCRIPCIÓN': 'Monedero compacto minimalista para uso diario'
      }
    ]
  },
  {
    id: 'G_8',
    name: 'G_8',
    description: 'Colección de billeteras premium',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row8_1',
        groupId: 'G_8',
        'GRUPO': 'G_8',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF014',
        'CODIGO INTERNO NEG': 'INT014',
        'CODIGO DE BARRAS': '1234567890136',
        'SKU': 'SKU014',
        'MARCA': 'Premium Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BILLETERA',
        'USO': 'ELEGANTE',
        'SUB-USO': 'PREMIUM',
        'TENDENCIA': 'CLÁSICO',
        'TEXTURA': 'LISO',
        'EVENTO': 'Formal',
        'FAMILIA': 'Billeteras',
        'MODELO (NOMBRE COMÚN)': 'Billetera Premium',
        'ESTRUCTURA': 'C/TRJ',
        'MATERIAL': 'Cuero premium',
        'COLOR': 'Marrón',
        'TALLA': 'S',
        'PRECIO': 89.99,
        'DESCRIPCIÓN': 'Billetera premium de cuero para ocasiones especiales'
      }
    ]
  },
  {
    id: 'G_9',
    name: 'G_9',
    description: 'Colección de maletas de viaje',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row9_1',
        groupId: 'G_9',
        'GRUPO': 'G_9',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF015',
        'CODIGO INTERNO NEG': 'INT015',
        'CODIGO DE BARRAS': '1234567890137',
        'SKU': 'SKU015',
        'MARCA': 'Travel Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'MALETA',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MODERNO',
        'TEXTURA': 'TEXTURADO',
        'EVENTO': 'Viaje',
        'FAMILIA': 'Maletas',
        'MODELO (NOMBRE COMÚN)': 'Maleta de Viaje',
        'ESTRUCTURA': 'C/TRJ',
        'MATERIAL': 'Poliéster',
        'COLOR': 'Negro',
        'TALLA': 'L',
        'PRECIO': 199.99,
        'DESCRIPCIÓN': 'Maleta de viaje moderna y funcional'
      }
    ]
  },
  {
    id: 'G_10',
    name: 'G_10',
    description: 'Colección de riñoneras deportivas',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row10_1',
        groupId: 'G_10',
        'GRUPO': 'G_10',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF016',
        'CODIGO INTERNO NEG': 'INT016',
        'CODIGO DE BARRAS': '1234567890138',
        'SKU': 'SKU016',
        'MARCA': 'Sport Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'RIÑONERA',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MODERNO',
        'TEXTURA': 'TEXTURADO',
        'EVENTO': 'Deportivo',
        'FAMILIA': 'Riñoneras',
        'MODELO (NOMBRE COMÚN)': 'Riñonera Sport',
        'ESTRUCTURA': 'SHOULDER',
        'MATERIAL': 'Nylon',
        'COLOR': 'Negro',
        'TALLA': 'M',
        'PRECIO': 69.99,
        'DESCRIPCIÓN': 'Riñonera deportiva para actividades físicas'
      }
    ]
  },
  {
    id: 'G_11',
    name: 'G_11',
    description: 'Colección de bolsos tote casuales',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row11_1',
        groupId: 'G_11',
        'GRUPO': 'G_11',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF017',
        'CODIGO INTERNO NEG': 'INT017',
        'CODIGO DE BARRAS': '1234567890139',
        'SKU': 'SKU017',
        'MARCA': 'Casual Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'TOTE',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MINIMALISTA',
        'TEXTURA': 'LISO',
        'EVENTO': 'Diario',
        'FAMILIA': 'Totes',
        'MODELO (NOMBRE COMÚN)': 'Tote Casual',
        'ESTRUCTURA': 'TOTE',
        'MATERIAL': 'Algodón',
        'COLOR': 'Beige',
        'TALLA': 'L',
        'PRECIO': 79.99,
        'DESCRIPCIÓN': 'Bolso tote casual para uso diario'
      }
    ]
  },
  {
    id: 'G_12',
    name: 'G_12',
    description: 'Colección de carteras shoulder',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row12_1',
        groupId: 'G_12',
        'GRUPO': 'G_12',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF018',
        'CODIGO INTERNO NEG': 'INT018',
        'CODIGO DE BARRAS': '1234567890140',
        'SKU': 'SKU018',
        'MARCA': 'Shoulder Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'CARTERA',
        'USO': 'ELEGANTE',
        'SUB-USO': 'PREMIUM',
        'TENDENCIA': 'CLÁSICO',
        'TEXTURA': 'LISO',
        'EVENTO': 'Formal',
        'FAMILIA': 'Carteras',
        'MODELO (NOMBRE COMÚN)': 'Cartera Shoulder',
        'ESTRUCTURA': 'SHOULDER',
        'MATERIAL': 'Cuero premium',
        'COLOR': 'Negro',
        'TALLA': 'M',
        'PRECIO': 249.99,
        'DESCRIPCIÓN': 'Cartera shoulder elegante para ocasiones especiales'
      }
    ]
  },
  {
    id: 'G_13',
    name: 'G_13',
    description: 'Colección de bolsos hobo',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row13_1',
        groupId: 'G_13',
        'GRUPO': 'G_13',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF019',
        'CODIGO INTERNO NEG': 'INT019',
        'CODIGO DE BARRAS': '1234567890141',
        'SKU': 'SKU019',
        'MARCA': 'Hobo Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BOLSO',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'VINTAGE',
        'TEXTURA': 'SUAVE',
        'EVENTO': 'Casual',
        'FAMILIA': 'Bolsos',
        'MODELO (NOMBRE COMÚN)': 'Bolso Hobo',
        'ESTRUCTURA': 'HOBO',
        'MATERIAL': 'Cuero suave',
        'COLOR': 'Marrón',
        'TALLA': 'L',
        'PRECIO': 159.99,
        'DESCRIPCIÓN': 'Bolso hobo con estilo vintage y textura suave'
      }
    ]
  },
  {
    id: 'G_14',
    name: 'G_14',
    description: 'Colección de bolsos bowling',
    category: 'WOMEN',
    representativePhoto: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    additionalPhotos: [
      'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400'
    ],
    rows: [
      {
        id: 'row14_1',
        groupId: 'G_14',
        'GRUPO': 'G_14',
        'FOTO': 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
        'FOTOS ADICIONALES': 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=400',
        'COD. REF. PROVEE.': 'REF020',
        'CODIGO INTERNO NEG': 'INT020',
        'CODIGO DE BARRAS': '1234567890142',
        'SKU': 'SKU020',
        'MARCA': 'Bowling Brand',
        'CATEGORIA': 'WOMEN',
        'SUBCATEGORÍA': 'BOLSO',
        'USO': 'CASUAL',
        'SUB-USO': 'BASICO',
        'TENDENCIA': 'MODERNO',
        'TEXTURA': 'GRANULADO',
        'EVENTO': 'Casual',
        'FAMILIA': 'Bolsos',
        'MODELO (NOMBRE COMÚN)': 'Bolso Bowling',
        'ESTRUCTURA': 'BOWLING',
        'MATERIAL': 'Cuero',
        'COLOR': 'Negro',
        'TALLA': 'M',
        'PRECIO': 139.99,
        'DESCRIPCIÓN': 'Bolso bowling moderno con textura granulada'
      }
    ]
  }
];

export const sampleTable = {
  id: 'products',
  name: 'Productos',
  columns: sampleColumns,
  groups: sampleGroups
}; 
 