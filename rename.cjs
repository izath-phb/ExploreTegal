const fs = require('fs');
const path = require('path');

const dirMap = {
  'src/components': 'src/komponen'
};

const fileMap = {
  'Home': 'Beranda',
  'Hero': 'SpandukUtama',
  'History': 'Sejarah',
  'Culture': 'Budaya',
  'Culinary': 'Kuliner',
  'Tourism': 'Wisata',
  'Modern': 'PotensiModern',
  'InteractiveMap': 'PetaInteraktif',
  'Navbar': 'Navigasi',
  'Footer': 'BagianBawah',
  'CustomCursor': 'KursorKustom',
  'WeatherWidget': 'WidgetCuaca',
  'AnimatedPage': 'HalamanAnimasi'
};

// 1. Rename folder
if (fs.existsSync('src/components')) {
  fs.renameSync('src/components', 'src/komponen');
}

const dir = 'src/komponen';

// 2. Rename files
const files = fs.readdirSync(dir);
files.forEach(file => {
  let newFile = file;
  for (const [oldName, newName] of Object.entries(fileMap)) {
    if (newFile.includes(oldName)) {
      newFile = newFile.replace(oldName, newName);
    }
  }
  if (file !== newFile) {
    fs.renameSync(path.join(dir, file), path.join(dir, newFile));
  }
});

// 3. Update file contents
function updateContent(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  for (const [oldName, newName] of Object.entries(fileMap)) {
    // Replace exact case-sensitive word matches
    const regex1 = new RegExp(`\\b${oldName}\\b`, 'g');
    content = content.replace(regex1, newName);
  }
  
  // also change './components/' to './komponen/' in App.jsx
  if (filePath.includes('App.jsx')) {
    content = content.replace(/\/components\//g, '/komponen/');
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
}

// Update all files in komponen
const newFiles = fs.readdirSync(dir);
newFiles.forEach(file => {
  const stat = fs.statSync(path.join(dir, file));
  if (stat.isFile()) {
    updateContent(path.join(dir, file));
  }
});

// Update App.jsx
updateContent('src/App.jsx');

console.log("Renaming and content updating complete.");
