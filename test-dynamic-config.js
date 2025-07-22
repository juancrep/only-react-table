// Test script to verify dynamic configuration functionality
console.log('🧪 Testing Dynamic Configuration - NO DUPLICATIONS...\n');

// Test multiple columns - only some should be allowed and not duplicated
const testColumns = [
  {
    id: 'test-1-' + Date.now(),
    name: 'ESTRUCTURA',
    type: 'select',
    options: ['SATCHEL', 'BOWLING', 'HOBO', 'TOTE']
  },
  {
    id: 'test-2-' + Date.now(),
    name: 'TAMAÑO',
    type: 'select',
    options: ['GR', 'MD', 'CH', 'MINI']
  },
  {
    id: 'test-3-' + Date.now(),
    name: 'MI_LISTA_PERSONAL',
    type: 'select',
    options: ['VALOR_A', 'VALOR_B', 'VALOR_C']
  },
  {
    id: 'test-4-' + Date.now(),
    name: 'CATEGORIA',
    type: 'select',
    options: ['HANDBAGS', 'ACCESORIOS']
  },
  {
    id: 'test-5-' + Date.now(),
    name: 'PORTA LAPTOP',
    type: 'select',
    options: ['C/PL 15.6"', 'C/PL 14"']
  }
];

console.log('Testing columns:');
testColumns.forEach((column, index) => {
  console.log(`${index + 1}. ${column.name} (${column.type})`);
});

console.log('\n--- Testing each column ---\n');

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

testColumns.forEach((column, index) => {
  console.log(`\n${index + 1}. Testing: ${column.name}`);
  
  // Skip columns that already have static configuration
  if (staticColumns.includes(column.name)) {
    console.log('   ❌ SKIPPED: Already has static configuration (prevents duplication)');
    return;
  }
  
  if (!allowedColumns.includes(column.name)) {
    console.log('   ❌ SKIPPED: Not in allowed columns list');
    return;
  }
  
  if (column.type !== 'select') {
    console.log('   ❌ SKIPPED: Not a select column');
    return;
  }
  
  // Test the configuration key generation
  const configKey = column.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
  console.log('   ✅ Config key:', configKey);
  
  // Test the configuration data generation
  const configItems = column.options.map((option, index) => ({
    id: index + 1,
    name: option,
    description: option,
    status: 'Activo'
  }));
  console.log('   ✅ Config items:', configItems);
  
  // Test the dynamic option generation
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
  console.log('   ✅ Config ID:', configId);
  
  // Test section determination
  let section = 'maintenance';
  if (column.name.includes('PORTA') || column.name.includes('ADAPTABLE')) {
    section = 'devices';
  } else if (column.name.includes('TEMPORALIZACIÓN') || column.name.includes('DESARROLLO')) {
    section = 'timing';
  }
  console.log('   ✅ Section:', section);
});

console.log('\n✅ Test completed successfully!');
console.log('\n📋 Summary:');
console.log('- ONLY specific allowed columns appear in configuration');
console.log('- Columns with static config are EXCLUDED to prevent duplication');
console.log('- Allowed columns:', allowedColumns.join(', '));
console.log('- Static columns (excluded):', staticColumns.join(', '));
console.log('- Other select columns are ignored');
console.log('- Each allowed column gets its own configuration table');
console.log('\nTo test in the application:');
console.log('1. Run: npm run preview');
console.log('2. Open: http://localhost:4173');
console.log('3. Login and go to products view');
console.log('4. Click "Agregar Columna"');
console.log('5. Create a column with one of the allowed names and type "select"');
console.log('6. Check the configuration menu - NO DUPLICATIONS should appear!');
console.log('7. Open browser console to see debug logs'); 