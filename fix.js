const fs = require('fs');
const path = 'C:/Users/Administrator/Documents/' + String.fromCharCode(36186) + String.fromCharCode(38065) + '/toolsite/js/app.js';
let js = fs.readFileSync(path, 'utf8');

const reps = [
  ['category: \\'Developer\\'', 'category: \\'' + String.fromCharCode(24320) + String.fromCharCode(21457) + String.fromCharCode(24037) + String.fromCharCode(20855) + '\\''],
];
reps.forEach(([k,v]) => { js = js.split(k).join(v); });
fs.writeFileSync(path, js, 'utf8');
console.log('Done');
