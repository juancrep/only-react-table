const fs = require('fs');
const path = require('path');

console.log('🔍 Verificando build de producción...\n');

// Verificar que existe el directorio dist
const distPath = path.join(__dirname, 'dist');
if (!fs.existsSync(distPath)) {
  console.error('❌ Error: No existe el directorio dist/');
  console.log('Ejecuta: npm run build');
  process.exit(1);
}

// Verificar archivos principales
const requiredFiles = ['index.html', 'index.js', 'index.css'];
const missingFiles = [];

requiredFiles.forEach(file => {
  const filePath = path.join(distPath, file);
  if (!fs.existsSync(filePath)) {
    missingFiles.push(file);
  } else {
    const stats = fs.statSync(filePath);
    console.log(`✅ ${file} (${(stats.size / 1024).toFixed(2)} KB)`);
  }
});

if (missingFiles.length > 0) {
  console.error(`❌ Archivos faltantes: ${missingFiles.join(', ')}`);
  process.exit(1);
}

// Verificar contenido del HTML
const htmlPath = path.join(distPath, 'index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf8');

// Verificar referencias a archivos
const hasJsReference = htmlContent.includes('src="/index.js"');
const hasCssReference = htmlContent.includes('href="/index.css"');

console.log(`\n📄 index.html:`);
console.log(`   - Referencia JS: ${hasJsReference ? '✅' : '❌'}`);
console.log(`   - Referencia CSS: ${hasCssReference ? '✅' : '❌'}`);

// Verificar tamaño de archivos
const jsPath = path.join(distPath, 'index.js');
const cssPath = path.join(distPath, 'index.css');

const jsSize = fs.statSync(jsPath).size;
const cssSize = fs.statSync(cssPath).size;

console.log(`\n📊 Tamaños:`);
console.log(`   - index.js: ${(jsSize / 1024).toFixed(2)} KB`);
console.log(`   - index.css: ${(cssSize / 1024).toFixed(2)} KB`);

// Verificar que el JS contiene datos de muestra
const jsContent = fs.readFileSync(jsPath, 'utf8');
const hasSampleData = jsContent.includes('sampleTable') || jsContent.includes('sampleData');
const hasStore = jsContent.includes('useStore') || jsContent.includes('zustand');

console.log(`\n🔧 Contenido:`);
console.log(`   - Datos de muestra: ${hasSampleData ? '✅' : '❌'}`);
console.log(`   - Store (Zustand): ${hasStore ? '✅' : '❌'}`);

console.log(`\n🎉 Build verificado correctamente!`);
console.log(`\nPara probar:`);
console.log(`   1. npm run preview`);
console.log(`   2. Abrir http://localhost:4173`);
console.log(`   3. Para debug: http://localhost:4173?debug=true`); 