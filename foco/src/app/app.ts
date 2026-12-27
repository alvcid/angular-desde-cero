import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Plan } from './plan';
import { Pomodoro } from './pomodoro';
import { Icono } from './icono';

function temaInicial(): boolean {
  try {
    const guardado = localStorage.getItem('foco.tema');
    if (guardado) return guardado === 'oscuro';
  } catch { /* Se utilizará la preferencia del dispositivo. */ }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Icono],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: { '[class.oscuro]': 'oscuro()' },
})
export class App {
  readonly plan = inject(Plan);
  readonly reloj = inject(Pomodoro);
  readonly oscuro = signal(temaInicial());

  irAlReloj(): void {
    const destino = document.getElementById('temporizador');
    destino?.scrollIntoView({ block: 'center' });
    destino?.focus({ preventScroll: true });
  }

  cambiarTema(): void {
    this.oscuro.update(v => !v);
    try {
      localStorage.setItem('foco.tema', this.oscuro() ? 'oscuro' : 'claro');
    } catch { /* El cambio sigue activo en memoria. */ }
  }
}
