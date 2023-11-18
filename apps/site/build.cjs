const { readFileSync, writeFileSync, mkdirSync } = require('fs');
const { join, dirname } = require('path');

const tokensPath = join(dirname(require.resolve('@lab/tokens/package.json')), 'dist', 'tokens.json');
const tokens = JSON.parse(readFileSync(tokensPath, 'utf8'));
const outDir = join(__dirname, 'dist');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'page.txt'), `brand ${tokens.brand}\n`);
console.log('@lab/site used tokens', tokens.brand);