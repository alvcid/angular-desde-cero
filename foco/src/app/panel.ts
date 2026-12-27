import { Component, inject } from '@angular/core';
import { Plan } from './plan';
import { Duracion } from './duracion';
import { Icono } from './icono';

@Component({
  selector: 'app-panel',
  imports: [Duracion, Icono],
  templateUrl: './panel.html',
})
export class Panel {
  readonly plan = inject(Plan);
}
