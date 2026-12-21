import { readFileSync, writeFileSync } from 'node:fs';

// El documento de distribución lleva el módulo compilado dentro del HTML.
// La hoja CSS, los SVG, las capturas y las fuentes se sirven con rutas relativas.
const plantilla = readFileSync('guia/index.html', 'utf8');
const codigo = readFileSync('dist/guia/browser/main.js', 'utf8').replace(/<\/script/gi, '<\\/script');
const salida = plantilla.replace('<!-- Angular -->', () => '<script type="module">' + codigo + '</script>');
writeFileSync('../index.html', salida);
