const fs = require('fs');
fs.mkdirSync('www/lib', { recursive: true });
fs.copyFileSync('node_modules/xlsx/dist/xlsx.full.min.js', 'www/lib/xlsx.full.min.js');
fs.copyFileSync('node_modules/html2canvas/dist/html2canvas.min.js', 'www/lib/html2canvas.min.js');
console.log('libs copied');
