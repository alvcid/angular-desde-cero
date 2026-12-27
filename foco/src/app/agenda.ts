import { Component, computed, inject, signal } from '@angular/core';
import { Duracion } from './duracion';
import { Icono } from './icono';
import { Nueva } from './nueva';
import { Panel } from './panel';
import { Plan } from './plan';
import { Reloj } from './reloj';
import { asignaturas, materia, Sesion } from './sesion';

@Component({
  selector: 'app-agenda',
  imports: [Duracion, Icono, Nueva, Panel, Reloj],
  templateUrl: './agenda.html',
})
export class Agenda {
  readonly plan = inject(Plan);
  readonly opciones = asignaturas;
  readonly materia = materia;
  readonly filtros = ['Todas', 'Pendientes', 'Hechas'] as const;
  readonly filtro = signal<typeof this.filtros[number]>('Todas');
  readonly asignatura = signal('');
  readonly mensaje = signal('');
  readonly visibles = computed(() => {
    const estado = this.filtro();
    const nombre = this.asignatura();
    return this.plan.sesiones().filter(s =>
      (!nombre || s.asignatura === nombre) &&
      (estado === 'Todas' || s.hecha === (estado === 'Hechas'))
    );
  });

  mostrarTodas(texto = ''): void {
    this.filtro.set('Todas');
    this.asignatura.set('');
    this.mensaje.set(texto);
  }

  cambiar(s: Sesion): void {
    this.plan.alternar(s.id);
    this.mensaje.set((s.hecha ? 'Pendiente: ' : 'Completada: ') + s.titulo);
  }

  quitar(s: Sesion): void {
    if (confirm('¿Eliminar «' + s.titulo + '» del plan?')) {
      this.plan.eliminar(s.id);
      this.mensaje.set('Sesión eliminada: ' + s.titulo);
    }
  }
}
