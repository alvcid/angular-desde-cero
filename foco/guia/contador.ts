import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-contador',
  template: `
    <p aria-live="polite">{{ bloques() }} bloques · {{ minutos() }} min</p>
    <button (click)="sumar()">Añadir bloque</button>
    <button (click)="bloques.set(0)" [disabled]="bloques() === 0">Reiniciar</button>
  `,
})
export class Contador {
  readonly bloques = signal(0);
  readonly minutos = computed(() => this.bloques() * 25);

  sumar(): void {
    this.bloques.update(n => n + 1);
  }
}
