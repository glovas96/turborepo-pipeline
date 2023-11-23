const { writeFileSync, mkdirSync } = require('fs');
const { join } = require('path');

const out = join(__dirname, 'dist', 'tokens.json');
mkdirSync(join(__dirname, 'dist'), { recursive: true });
writeFileSync(out, JSON.stringify({ brand: '#2563eb', builtAt: Date.now() }, null, 2));
console.log('@lab/tokens → dist/tokens.json');