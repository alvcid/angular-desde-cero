import { createApplication } from '@angular/platform-browser';
import { Indice } from './indice';
import { Contador } from './contador';
import { Enlace } from './enlace';

async function iniciar() {
  const app = await createApplication();
  app.bootstrap(Indice);
  app.bootstrap(Contador);
  app.bootstrap(Enlace);
}

iniciar().catch(error => console.error(error));

// Los fragmentos son HTML estático para poder leerlos sin ejecutar Angular.
document.querySelectorAll<HTMLButtonElement>('.copiar').forEach(boton => {
  boton.addEventListener('click', async () => {
    const codigo = boton.closest('.codigo')!.querySelector('pre')!;
    try {
      await navigator.clipboard.writeText(codigo.textContent || '');
      boton.innerText = 'Copiado';
    } catch {
      const rango = document.createRange();
      rango.selectNodeContents(codigo);
      const seleccion = window.getSelection()!;
      seleccion.removeAllRanges();
      seleccion.addRange(rango);
      boton.innerText = 'Usa Ctrl+C';
    }
    setTimeout(() => boton.innerText = 'Copiar', 2200);
  });
});
