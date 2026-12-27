# Foco

Planificador individual de sesiones de estudio. Angular 21, TypeScript, formularios reactivos, señales y Router. Las sesiones admiten título, duración de 5 a 180 minutos, asignatura y estado. La vista «Progreso» desglosa los minutos previstos y completados por asignatura. Los dos filtros de la agenda solo afectan a las filas visibles.

## Datos que conserva el navegador

- `foco.plan.v1` guarda las sesiones. Las de versiones anteriores pasan a «General» y se pueden reclasificar al editar.
- `foco.tema` guarda el modo claro u oscuro. Si no has elegido uno, se utiliza la preferencia inicial del dispositivo.
- `foco.pomodoro.v1` guarda el modo, la hora de fin o los segundos en pausa y los bloques completados. Un bloque de estudio dura 25 minutos y el descanso, 5. Al llegar a cero se espera a que inicies el siguiente periodo. El progreso del plan depende de las casillas que marcas.

Los datos pertenecen al navegador y al origen web. No hay sincronización entre dispositivos.

## Ejecutar el proyecto

Con Node.js 24 y npm, abre la terminal dentro de esta carpeta y ejecuta las dos órdenes en este orden. La primera descarga los paquetes de `package-lock.json` desde el registro de npm.

```sh
npm ci
npm start
```

Abre http://localhost:4200/ y usa Ctrl+C para terminar. Si usas PowerShell y no puedes iniciar npm.ps1, escribe `npm.cmd` en lugar de `npm`. No necesitas instalar Angular CLI globalmente ni configurar una base de datos. Para arrancar en otro puerto puedes usar `npm start -- --port 4300`. Cambiar de puerto cambia el origen del almacenamiento.

## Verificar y compilar

- `npm test -- --watch=false` ejecuta 16 pruebas con Vitest y jsdom.
- `npm run build` genera el sitio para un servidor web en `dist/foco/browser/`.
- `npm run demo` compila y reúne los estilos, la fuente Manrope y el único módulo en `dist/foco/demo.html`. El script `demo.mjs` presupone que el proyecto mantiene un solo archivo JavaScript y una hoja CSS. Conserva `dist/foco/3rdpartylicenses.txt` junto al HTML si lo distribuyes.

Las pantallas se encuentran en `src/app/agenda.*` y `src/app/progreso.*`. Los componentes `duracion.ts`, `panel.*`, `icono.ts` y `reloj.*` se comparten entre ambas vistas. El servicio `pomodoro.ts` conserva la cuenta atrás al cambiar de ruta. El formulario es `nueva.*`. El servicio `plan.ts` gestiona las operaciones y el almacenamiento y `sesion.ts` define y valida los datos. `app.routes.ts` asocia las rutas con cada pantalla.

En `public/` se incluye la tipografía Manrope con su licencia. El comando `npm run guia` compila el índice y los ejemplos interactivos del tutorial y actualiza `../index.html`.

La entrega contiene también `../demo/index.html`, una copia ya compilada. Los navegadores pueden restringir la persistencia en páginas abiertas desde disco. Usa el servidor local para verificarla en un origen HTTP estable.
