# Foco

Planificador individual de sesiones de estudio. Angular 21, TypeScript, formularios reactivos, señales y Router. El plan se guarda en la clave local `foco.plan.v1` del navegador. La duración es una estimación en minutos, no un registro de tiempo real.

## Ejecutar el proyecto

Con Node.js 24 y npm, abre la terminal dentro de esta carpeta y ejecuta las dos órdenes en este orden. La primera descarga los paquetes de `package-lock.json` desde el registro de npm.

```sh
npm ci
npm start
```

Abre http://localhost:4200/ y usa Ctrl+C para terminar. Si usas PowerShell y no puedes iniciar npm.ps1, escribe `npm.cmd` en lugar de `npm`. No necesitas instalar Angular CLI globalmente ni configurar una base de datos. Para arrancar en otro puerto puedes usar `npm start -- --port 4300`. Cambiar de puerto cambia el origen del almacenamiento.

## Verificar y compilar

- `npm test -- --watch=false` ejecuta ocho pruebas con Vitest y jsdom.
- `npm run build` genera el sitio para un servidor web en `dist/foco/browser/`.
- `npm run demo` compila y reúne los estilos y el único módulo en `dist/foco/demo.html`. El script `demo.mjs` presupone que el proyecto mantiene un solo archivo JavaScript y una hoja CSS. Conserva `dist/foco/3rdpartylicenses.txt` junto al HTML si lo distribuyes.

Las pantallas se encuentran en `src/app/agenda.*` y `src/app/progreso.*`. El componente duracion.ts presenta minutos en ambas vistas. El formulario es `nueva.*`. El servicio `plan.ts` gestiona las operaciones y el almacenamiento y `sesion.ts` define y valida los datos. `app.routes.ts` asocia las rutas con cada pantalla.

La entrega contiene también `../demo/index.html`, una copia ya compilada. Los navegadores pueden restringir la persistencia en páginas abiertas desde disco. Usa el servidor local para verificarla en un origen HTTP estable.
