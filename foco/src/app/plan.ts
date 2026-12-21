import { computed, Injectable, signal } from '@angular/core';
import { ejemplo, esSesion, Sesion } from './sesion';

const clave = 'foco.plan.v1';

@Injectable({ providedIn: 'root' })
export class Plan {
  readonly aviso = signal('');
  private readonly lista = signal<Sesion[]>(this.leer());
  readonly sesiones = this.lista.asReadonly();
  readonly hechas = computed(() => this.sesiones().filter(s => s.hecha));
  readonly total = computed(() => this.sesiones().reduce((n, s) => n + s.minutos, 0));
  readonly estudiado = computed(() => this.hechas().reduce((n, s) => n + s.minutos, 0));
  readonly porcentaje = computed(() =>
    this.total() ? Math.round(100 * this.estudiado() / this.total()) : 0
  );

  agregar(titulo: string, minutos: number): void {
    const id = this.sesiones().reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const nueva = { id, titulo: titulo.trim(), minutos, hecha: false };
    if (esSesion(nueva)) this.guardar([nueva, ...this.sesiones()]);
  }

  alternar(id: number): void {
    this.guardar(this.sesiones().map(s =>
      s.id === id ? { ...s, hecha: !s.hecha } : s
    ));
  }

  eliminar(id: number): void {
    this.guardar(this.sesiones().filter(s => s.id !== id));
  }

  private leer(): Sesion[] {
    try {
      const texto = localStorage.getItem(clave);
      if (texto === null) return ejemplo;
      const datos: unknown = JSON.parse(texto);
      if (Array.isArray(datos) && datos.every(esSesion)
          && new Set(datos.map(s => s.id)).size === datos.length) {
        return datos;
      }
    } catch {
      // Lectura bloqueada o JSON mal formado.
    }
    this.aviso.set('No se pudo leer el plan. Se muestran los ejemplos iniciales.');
    return ejemplo;
  }

  private guardar(datos: Sesion[]): void {
    this.lista.set(datos);
    try {
      localStorage.setItem(clave, JSON.stringify(datos));
      this.aviso.set('');
    } catch {
      this.aviso.set('Los cambios solo se conservarán mientras esta página siga abierta.');
    }
  }
}
