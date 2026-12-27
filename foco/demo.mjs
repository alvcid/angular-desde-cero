// Empaqueta el build de Foco para consultarlo sin servidor ni peticiones externas.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const dir = 'dist/foco/browser/';
const archivos = readdirSync(dir);
function cargar(extension) {
  const candidatos = archivos.filter(nombre => nombre.endsWith(extension));
  if (candidatos.length !== 1) throw Error('Se esperaba un único archivo ' + extension);
  return readFileSync(dir + candidatos[0], 'utf8');
}
const css = cargar('.css');
const js = cargar('.js').replace(/<\/script/gi, '<\\/script');
const html = readFileSync('src/index.html', 'utf8')
  .replace('manrope.woff2', 'data:font/woff2;base64,' + readFileSync('public/manrope.woff2').toString('base64'))
  .replace('<base href="/">', '')
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace('</body>', () => '<script type="module">' + js + '</script></body>');
writeFileSync('dist/foco/demo.html', html);
