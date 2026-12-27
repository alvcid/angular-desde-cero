import { computed, Injectable, OnDestroy, signal } from '@angular/core';

export const segundos = { Estudio: 25 * 60, Descanso: 5 * 60 };
export type Modo = keyof typeof segundos;
interface Estado {
  modo: Modo;
  hasta: number | null;
  pendientes: number;
  bloques: number;
}

const clave = 'foco.pomodoro.v1';
const inicial: Estado = { modo: 'Estudio', hasta: null, pendientes: segundos.Estudio, bloques: 0 };

@Injectable({ providedIn: 'root' })
export class Pomodoro implements OnDestroy {
  readonly aviso = signal('');
  private readonly estado = signal(this.leer());
  private readonly ahora = signal(Date.now());
  private intervalo?: ReturnType<typeof setInterval>;

  readonly modo = computed(() => this.estado().modo);
  readonly bloques = computed(() => this.estado().bloques);
  readonly activo = computed(() => this.estado().hasta !== null);
  readonly duracion = computed(() => segundos[this.modo()]);
  readonly faltan = computed(() => {
    const { hasta, pendientes } = this.estado();
    if (hasta === null) return pendientes;
    const diferencia = Math.ceil((hasta - this.ahora()) / 1000);
    return Math.max(0, Math.min(this.duracion(), diferencia));
  });
  readonly lectura = computed(() => {
    const n = this.faltan();
    const dos = (v: number) => String(v).padStart(2, '0');
    return dos(Math.floor(n / 60)) + ':' + dos(n % 60);
  });
  readonly finalizado = computed(() => this.faltan() === 0);
  readonly empezado = computed(() => this.activo() || (this.faltan() > 0 && this.faltan() < this.duracion()));

  constructor() {
    if (this.activo()) {
      this.actualizar();
      if (this.activo()) this.programar();
    }
  }

  iniciar(): void {
    if (this.activo()) return;
    const pendientes = this.faltan() || this.duracion();
    const ahora = Date.now();
    this.ahora.set(ahora);
    this.guardar({ ...this.estado(), pendientes, hasta: ahora + pendientes * 1000 });
    this.programar();
  }

  pausar(): void {
    this.actualizar();
    if (!this.activo()) return;
    this.detener();
    this.guardar({ ...this.estado(), hasta: null, pendientes: this.faltan() });
  }

  reiniciar(modo: Modo = this.modo()): void {
    this.detener();
    this.guardar({ modo, hasta: null, pendientes: segundos[modo], bloques: this.bloques() });
  }

  private actualizar(): void {
    this.ahora.set(Date.now());
    if (this.activo() && this.finalizado()) {
      this.detener();
      const bloques = this.bloques() + (this.modo() === 'Estudio' ? 1 : 0);
      this.guardar({ ...this.estado(), hasta: null, pendientes: 0, bloques });
    }
  }

  private programar(): void {
    this.detener();
    this.intervalo = setInterval(() => this.actualizar(), 250);
  }

  private detener(): void {
    clearInterval(this.intervalo);
    this.intervalo = undefined;
  }

  ngOnDestroy(): void {
    this.detener();
  }

  private leer(): Estado {
    try {
      const texto = localStorage.getItem(clave);
      if (texto === null) return inicial;
      const e: Estado = JSON.parse(texto);
      if ((e.modo === 'Estudio' || e.modo === 'Descanso')
          && Number.isSafeInteger(e.bloques) && e.bloques >= 0
          && Number.isInteger(e.pendientes) && e.pendientes >= 0 && e.pendientes <= segundos[e.modo]
          && (e.hasta === null || (Number.isSafeInteger(e.hasta) && e.hasta > 0))) return e;
    } catch {
      // La aplicación puede seguir funcionando sin almacenamiento.
    }
    this.aviso.set('No se ha podido recuperar el temporizador.');
    return inicial;
  }

  private guardar(estado: Estado): void {
    this.estado.set(estado);
    try {
      localStorage.setItem(clave, JSON.stringify(estado));
      this.aviso.set('');
    } catch {
      this.aviso.set('El temporizador solo se conserva en esta pestaña.');
    }
  }
}
