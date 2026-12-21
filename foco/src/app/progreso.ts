import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Duracion } from './duracion';
import { Plan } from './plan';

@Component({
  selector: 'app-progreso',
  imports: [Duracion, RouterLink],
  templateUrl: './progreso.html',
})
export class Progreso {
  readonly plan = inject(Plan);
}
