import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-enlace',
  imports: [FormsModule],
  template: `
    <label for="tema">Tema de estudio</label>
    <input id="tema" [(ngModel)]="tema" maxlength="60">
    <p aria-live="polite">Vista previa · {{ tema || 'Sin título' }}</p>
    <button (click)="tema = 'Componentes'">Restablecer</button>
  `,
})
export class Enlace {
  tema = 'Componentes';
}
