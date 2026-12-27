import { Component, input } from '@angular/core';

// Trazos sobre una cuadrícula de 24 × 24. Los botones aportan el nombre accesible.
const dibujos = {
  codigo: 'M8 6 2 12l6 6M16 6l6 6-6 6M14 3l-4 18',
  datos: 'M4 6a8 3.5 0 1 0 16 0 8 3.5 0 1 0-16 0V18a8 3.5 0 0 0 16 0V6M4 12a8 3.5 0 0 0 16 0',
  pluma: 'M20 20 9 18 3 6l3-3 12 6 2 11ZM5 5l6 6M11 13a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
  suma: 'M19 7V4H5l8 8-8 8h14v-3',
  red: 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4',
  libro: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  lista: 'M8 5H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M8 3h8v4H8zM8 14l3 3 5-6',
  grafico: 'M4 20v-7m8 7V4m8 16V9',
  luna: 'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',
  sol: 'M7 12a5 5 0 1 0 10 0 5 5 0 0 0-10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  tiempo: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M12 7v5l3 2',
  hecho: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M8 12l3 3 5-6',
  mas: 'M5 12h14M12 5v14',
  cerrar: 'M6 6l12 12M6 18 18 6',
  editar: 'M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM14 5l5 5',
  borrar: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
  filtro: 'M3 6h18M6 12h12M9 18h6',
  abajo: 'M6 9l6 6 6-6',
  volver: 'M20 12H4M10 6l-6 6 6 6',
  reloj: 'M4 14a8 8 0 1 0 16 0 8 8 0 1 0-16 0M10 2h4M12 2v4M18 8l2-2M12 14l3-4',
  reset: 'M4 4v6h6M4 10a8.6 8.6 0 1 1 .8 6',
  iniciar: 'M6 4Q6 2 8 3l12 8q1 1 0 2L8 21Q6 22 6 20Z',
  pausa: 'M6 4h3v16H6zM15 4h3v16h-3z',
  rayo: 'M14 2 4 14h7l-1 8 10-12h-7z',
};

@Component({
  selector: 'app-icono',
  host: { 'aria-hidden': 'true' },
  template: `<svg viewBox="0 0 24 24" width="100%" height="100%"
      stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"
      [attr.fill]="nombre() === 'iniciar' || nombre() === 'pausa' ? 'currentColor' : 'none'">
    <path [attr.d]="dibujos[nombre()]" />
  </svg>`,
})
export class Icono {
  readonly nombre = input.required<keyof typeof dibujos>();
  readonly dibujos = dibujos;
}
