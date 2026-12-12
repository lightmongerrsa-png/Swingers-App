// Copies the Firebase browser files into www/vendor so the app starts without internet.
import { mkdirSync, copyFileSync } from 'node:fs';

mkdirSync('www/vendor', { recursive: true });
for (const part of ['app', 'auth', 'firestore']) {
  const file = `firebase-${part}-compat.js`;
  copyFileSync(`node_modules/firebase/${file}`, `www/vendor/${file}`);
}
console.log('Copied Firebase files to www/vendor');
