import { Component, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icono } from './icono';
import { Plan } from './plan';
import { Asignatura, asignaturas, Sesion } from './sesion';

@Component({
  selector: 'app-nueva',
  imports: [ReactiveFormsModule, Icono],
  templateUrl: './nueva.html',
})
export class Nueva {
  private readonly plan = inject(Plan);
  private readonly ventana = viewChild.required<ElementRef<HTMLDialogElement>>('ventana');
  readonly opciones = asignaturas;
  readonly editando = signal<number | null>(null);
  readonly guardada = output<string>();
  readonly formulario = inject(FormBuilder).nonNullable.group({
    titulo: ['', [Validators.required, Validators.maxLength(60),
      Validators.pattern(/^(?:\s*\S){3}.*$/)]],
    minutos: [25, [Validators.required, Validators.min(5),
      Validators.max(180), Validators.pattern(/^\d+$/)]],
    asignatura: ['General' as Asignatura, Validators.required],
  });

  abrir(s?: Sesion): void {
    this.editando.set(s?.id ?? null);
    this.formulario.reset(s ?? {});
    this.ventana().nativeElement.showModal();
  }

  enviar(): void {
    const campo = this.formulario.controls.titulo;
    campo.setValue(campo.value.trim());
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }
    const { titulo, minutos, asignatura } = this.formulario.getRawValue();
    const id = this.editando();
    if (id === null) this.plan.agregar(titulo, minutos, asignatura);
    else this.plan.editar(id, titulo, minutos, asignatura);
    this.guardada.emit((id === null ? 'Sesión añadida: ' : 'Sesión actualizada: ') + titulo);
    this.ventana().nativeElement.close();
  }
}
