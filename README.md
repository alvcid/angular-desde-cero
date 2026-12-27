# Angular desde cero

Una guía interactiva en español para construir **Foco**, un planificador de estudio con Angular 21. El recorrido de 13 capítulos parte de un saludo y avanza hasta los formularios reactivos, la comunicación entre componentes, las rutas, la persistencia local y las pruebas.

[Leer el tutorial](https://alvcid.github.io/angular-desde-cero/) · [Probar Foco](https://alvcid.github.io/angular-desde-cero/demo/) · [Descargar el proyecto](https://github.com/alvcid/angular-desde-cero/archive/refs/heads/main.zip)

![Vista del plan de estudio en Foco](recursos/capturas/plan.png)

## Qué puedes hacer en Foco

- Añade y edita sesiones, clasifícalas en seis asignaturas y combina los filtros de estado y materia.
- Consulta el tiempo pendiente y el progreso por asignatura. El ejemplo empieza con 20 de 90 minutos completados (22 %).
- Alterna bloques Pomodoro de 25 minutos con descansos de 5. El reloj se puede pausar y mantiene la cuenta al cambiar de pantalla. Marcar una sesión como hecha es una decisión independiente.
- Cambia de tema y prueba la interfaz en móvil. Las animaciones respetan la preferencia de movimiento reducido.

![Desglose de minutos en modo oscuro](recursos/capturas/oscuro.png)

## Consultar la copia local

Extrae el ZIP completo y abre **index.html** en la raíz. La guía incluye un índice dinámico, un contador, un ejemplo de enlace bidireccional y ejercicios con solución. **demo/index.html** abre Foco directamente. Las fuentes, los estilos, las capturas y el código compilado están incluidos. Solo los enlaces externos requieren conexión.

## Trabajar con los fuentes

El proyecto se ha probado con Node.js 24 y npm 11. Desde la raíz del repositorio ejecuta las órdenes en este orden.

```sh
cd foco
npm ci
npm start
```

Abre [localhost:4200](http://localhost:4200/). El plan se conserva por origen, de modo que la copia local, el sitio publicado y el servidor de desarrollo pueden contener planes distintos. Usa datos de práctica. Puedes detener el servidor con Ctrl+C.

| Comando dentro de `foco/` | Función |
| --- | --- |
| `npm test -- --watch=false` | Ejecuta las 16 pruebas del planificador. |
| `npm run build` | Compila Foco para un servidor web en `dist/foco/browser/`. |
| `npm run demo` | Genera `dist/foco/demo.html` con la fuente, los estilos y el módulo integrados. |
| `npm run guia` | Compila los componentes del tutorial y actualiza `index.html` en la raíz del repositorio. |

## Estructura y publicación

- [foco/src/app](foco/src/app) contiene los componentes, los servicios del plan y del temporizador, el enrutador y las pruebas de Foco.
- [foco/guia](foco/guia) contiene la plantilla HTML del tutorial, los componentes del índice, el contador y el enlace bidireccional, y el script que integra el código compilado.
- [recursos](recursos) contiene la hoja de estilos del tutorial, los SVG, cuatro capturas de la aplicación y las tipografías con sus licencias.
- [demo](demo) contiene la copia distribuible del planificador y los avisos de terceros.

GitHub Pages sirve la raíz de la rama `main`. Tras modificar la plantilla o los componentes del tutorial, ejecuta `npm run guia`. Al modificar Foco, copia el resultado de `npm run demo` en `demo/index.html` y su archivo `3rdpartylicenses.txt` en `demo/`. Actualiza también los ejemplos de la guía si el cambio afecta al código explicado.
