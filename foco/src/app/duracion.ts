import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-duracion',
  template: '{{ texto() }}',
})
export class Duracion {
  readonly minutos = input.required<number>();
  readonly texto = computed(() => {
    const horas = Math.floor(this.minutos() / 60);
    const resto = this.minutos() % 60;
    if (horas === 0) return resto + ' min';
    return horas + ' h' + (resto ? ' ' + resto + ' min' : '');
  });
}
