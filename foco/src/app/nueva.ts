import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Plan } from './plan';

@Component({
  selector: 'app-nueva',
  imports: [ReactiveFormsModule],
  templateUrl: './nueva.html',
})
export class Nueva {
  private readonly plan = inject(Plan);
  readonly creada = output<string>();
  readonly formulario = inject(FormBuilder).nonNullable.group({
    titulo: ['', [Validators.required, Validators.maxLength(60),
      Validators.pattern(/^\S(?:.*\S){2,}$/)]],
    minutos: [25, [Validators.required, Validators.min(5),
      Validators.max(180), Validators.pattern(/^\d+$/)]],
  });

  enviar(): void {
    const campo = this.formulario.controls.titulo;
    campo.setValue(campo.value.trim());
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { titulo, minutos } = this.formulario.getRawValue();
    this.plan.agregar(titulo, minutos);
    this.creada.emit(titulo);
    this.formulario.reset();
  }
}
