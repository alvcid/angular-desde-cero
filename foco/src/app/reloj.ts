import { Component, inject } from '@angular/core';
import { Icono } from './icono';
import { Modo, Pomodoro } from './pomodoro';

@Component({
  selector: 'app-reloj',
  imports: [Icono],
  templateUrl: './reloj.html',
})
export class Reloj {
  readonly reloj = inject(Pomodoro);
  readonly modos: Modo[] = ['Estudio', 'Descanso'];

  cambiar(modo: Modo): void {
    if (modo === this.reloj.modo()) return;
    if (!this.reloj.empezado() || confirm('¿Descartar el tiempo de este bloque y cambiar de modo?')) {
      this.reloj.reiniciar(modo);
    }
  }

  alternar(): void {
    if (this.reloj.finalizado()) {
      this.reloj.reiniciar(this.reloj.modo() === 'Estudio' ? 'Descanso' : 'Estudio');
    }
    if (this.reloj.activo()) this.reloj.pausar();
    else this.reloj.iniciar();
  }
}
