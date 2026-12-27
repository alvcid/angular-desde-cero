import { computed, Injectable, signal } from '@angular/core';
import { Asignatura, asignaturas, ejemplo, esSesion, Sesion } from './sesion';

const clave = 'foco.plan.v1';
const sumar = (lista: Sesion[]) => lista.reduce((n, s) => n + s.minutos, 0);

@Injectable({ providedIn: 'root' })
export class Plan {
  readonly aviso = signal('');
  private readonly lista = signal<Sesion[]>(this.leer());
  readonly sesiones = this.lista.asReadonly();
  readonly hechas = computed(() => this.sesiones().filter(s => s.hecha));
  readonly pendientes = computed(() => this.sesiones().filter(s => !s.hecha));
  readonly total = computed(() => sumar(this.sesiones()));
  readonly estudiado = computed(() => sumar(this.hechas()));
  readonly restante = computed(() => this.total() - this.estudiado());
  readonly porcentaje = computed(() =>
    this.total() ? Math.round(100 * this.estudiado() / this.total()) : 0
  );

  readonly porAsignatura = computed(() => asignaturas.map(a => {
    const grupo = this.sesiones().filter(s => s.asignatura === a.nombre);
    const total = sumar(grupo);
    const hecho = sumar(grupo.filter(s => s.hecha));
    return { ...a, total, hecho, avance: total ? Math.round(100 * hecho / total) : 0 };
  }).filter(a => a.total > 0));

  agregar(titulo: string, minutos: number, asignatura: Asignatura = 'General'): void {
    const id = this.sesiones().reduce((max, s) => Math.max(max, s.id), 0) + 1;
    const nueva = { id, titulo: titulo.trim(), minutos, asignatura, hecha: false };
    if (esSesion(nueva)) this.guardar([nueva, ...this.sesiones()]);
  }

  editar(id: number, titulo: string, minutos: number, asignatura: Asignatura): void {
    const actual = this.sesiones().find(s => s.id === id);
    if (!actual) return;
    const cambio = { ...actual, titulo: titulo.trim(), minutos, asignatura };
    if (esSesion(cambio)) this.guardar(this.sesiones().map(s => s.id === id ? cambio : s));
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
      if (Array.isArray(datos)) {
        // Los planes anteriores a las categorías conservan título, minutos y estado.
        const lista = datos.map(s => ({ asignatura: 'General', ...s }));
        if (lista.every(esSesion) && new Set(lista.map(s => s.id)).size === lista.length) {
          return lista;
        }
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
      this.aviso.set('El plan solo se conservará mientras esta página siga abierta.');
    }
  }
}
