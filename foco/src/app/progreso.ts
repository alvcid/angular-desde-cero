import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Duracion } from './duracion';
import { Icono } from './icono';
import { Panel } from './panel';
import { Plan } from './plan';
import { Reloj } from './reloj';

@Component({
  selector: 'app-progreso',
  imports: [RouterLink, Duracion, Icono, Panel, Reloj],
  templateUrl: './progreso.html',
})
export class Progreso {
  readonly plan = inject(Plan);
}
