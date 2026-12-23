// node src/build.js  →  사진과 QR 코드를 넣어 publish/index.html 하나로 합칩니다
const fs = require('fs'), path = require('path');
const read = f => fs.readFileSync(path.join(__dirname, f));
const photo = f => 'data:image/jpeg;base64,' + read(f).toString('base64');
const html = read('template.html').toString()
  .replace('__QRJS__', () => read('qr.js').toString())
  .replace('__PHOTO1__', () => photo('photo1.jpg'))
  .replace('__PHOTO2__', () => photo('photo2.jpg'));
fs.writeFileSync(path.join(__dirname, '..', 'publish', 'index.html'), html);
console.log('index.html', Math.round(html.length / 1024) + 'KB');
