import { copyFile } from 'node:fs/promises'

await copyFile('dist/index.html', 'dist/404.html')
console.log('Prepared GitHub Pages fallback: dist/404.html')
