const fs = require('fs-extra');
const path = require('path');

console.log('Building PPTB tool...');

const distDir = path.join(__dirname, 'dist');

// Ensure dist directory exists and is clean
fs.ensureDirSync(distDir);

// Copy all necessary files and folders
const itemsToCopy = [
  'drb_index.htm',
  'index.html',
  'LICENSE',
  'PPTB_README.md',
  'css',
  'img',
  'js'
];

console.log('Copying files to dist folder...');

itemsToCopy.forEach(item => {
  const srcPath = path.join(__dirname, item);
  const destPath = path.join(distDir, item);
  
  if (fs.existsSync(srcPath)) {
    fs.copySync(srcPath, destPath);
    console.log(`✓ Copied ${item}`);
  } else {
    console.warn(`⚠ Warning: ${item} not found, skipping...`);
  }
});

// Copy package.json to dist
const packageJson = require('./package.json');
fs.writeJsonSync(path.join(distDir, 'package.json'), packageJson, { spaces: 2 });
console.log('✓ Copied package.json');

// Create a README.md in dist (copy PPTB_README.md as README.md)
if (fs.existsSync(path.join(__dirname, 'PPTB_README.md'))) {
  fs.copySync(
    path.join(__dirname, 'PPTB_README.md'),
    path.join(distDir, 'README.md')
  );
  console.log('✓ Created README.md from PPTB_README.md');
}

console.log('\n✅ Build completed successfully!');
console.log(`📦 Distribution files are in: ${distDir}`);
console.log('\nYou can now publish this tool by running:');
console.log('  cd dist');
console.log('  npm publish --access public');
