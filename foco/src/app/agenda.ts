import { Component, computed, inject, signal } from '@angular/core';
import { Nueva } from './nueva';
import { Duracion } from './duracion';
import { Plan } from './plan';

@Component({
  selector: 'app-agenda',
  imports: [Duracion, Nueva],
  templateUrl: './agenda.html',
})
export class Agenda {
  readonly plan = inject(Plan);
  readonly filtros = ['Todas', 'Pendientes', 'Hechas'] as const;
  readonly filtro = signal<typeof this.filtros[number]>('Todas');
  readonly mensaje = signal('');
  readonly visibles = computed(() => {
    const filtro = this.filtro();
    if (filtro === 'Todas') return this.plan.sesiones();
    return this.plan.sesiones().filter(s => s.hecha === (filtro === 'Hechas'));
  });

  mostrarNueva(titulo: string): void {
    this.filtro.set('Todas');
    this.mensaje.set('Sesión añadida: ' + titulo);
  }

  quitar(id: number, titulo: string): void {
    if (confirm('¿Eliminar «' + titulo + '» del plan?')) {
      this.plan.eliminar(id);
      this.mensaje.set('Sesión eliminada: ' + titulo);
    }
  }
}
