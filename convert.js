const fs = require('fs');
const path = require('path');

const csv = fs.readFileSync(path.join(__dirname, 'data2.csv'), 'utf-8');
const lines = csv.split('\n').filter(line => line.trim().length > 0);

const headers = lines[0].split(',').map(h => h.trim());
// Product name ,Category,Image link ,Code,Price

const products = [];

for (let i = 1; i < lines.length; i++) {
  // Simple CSV parsing that handles quotes
  const line = lines[i];
  const row = [];
  let inQuotes = false;
  let currentVal = '';
  
  for (let j = 0; j < line.length; j++) {
    const char = line[j];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      row.push(currentVal.trim());
      currentVal = '';
    } else {
      currentVal += char;
    }
  }
  row.push(currentVal.trim());
  
  if (row.length < 5) continue;
  
  const name = row[0];
  const category = row[1];
  const image = row[2];
  const code = row[3];
  let priceStr = row[4];
  
  // Clean price: remove non-digits
  priceStr = priceStr.replace(/[^0-9]/g, '');
  const price = priceStr ? parseInt(priceStr, 10) : 0;
  
  products.push({
    id: i,
    name: name,
    category: category.toLowerCase().replace(/[^a-z0-9]/g, ''),
    occasion: category.toLowerCase().replace(/[^a-z0-9]/g, ''),
    fabric: category,
    image: image,
    code: code,
    price: price,
    description: name + ' - ' + category,
    details: {
      code: code
    }
  });
}

const jsContent = `export const allProducts = ${JSON.stringify(products, null, 2)};\n`;

const targetDir = path.join(__dirname, 'src', 'data');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir);
}

fs.writeFileSync(path.join(targetDir, 'products.js'), jsContent);
console.log('Successfully created products.js with ' + products.length + ' products.');
