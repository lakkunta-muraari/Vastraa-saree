const fs = require('fs');

async function download() {
  const url = 'https://docs.google.com/spreadsheets/d/1eiy39w6OFqnfgQpoYXxAYbmzc4ce1dGJFXWzjkvcU9E/export?format=csv&gid=1179984619';
  const response = await fetch(url);
  const text = await response.text();
  fs.writeFileSync('data2.csv', text);
  console.log('Downloaded');
}
download();
