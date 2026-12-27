import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Agenda } from './agenda';
import { Duracion } from './duracion';
import { Nueva } from './nueva';
import { Pomodoro } from './pomodoro';
import { Plan } from './plan';

describe('Foco', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('formatea la misma entrada en minutos, horas y ambos', () => {
    const vista = TestBed.createComponent(Duracion);
    for (const [valor, texto] of [[45, '45 min'], [60, '1 h'], [75, '1 h 15 min']]) {
      vista.componentRef.setInput('minutos', valor);
      vista.detectChanges();
      expect(vista.nativeElement.textContent).toBe(texto);
    }
  });

  it('pondera el progreso por minutos y permite desmarcar', () => {
    const plan = TestBed.inject(Plan);
    expect(plan.total()).toBe(90);
    expect(plan.porcentaje()).toBe(22);
    plan.alternar(1);
    expect(plan.estudiado()).toBe(50);
    expect(plan.porcentaje()).toBe(56);
    plan.alternar(1);
    expect(plan.estudiado()).toBe(20);
  });

  it('conserva una lista vacía al reconstruir el servicio', () => {
    const plan = TestBed.inject(Plan);
    plan.sesiones().forEach(s => plan.eliminar(s.id));
    const recarga = new Plan();
    expect(recarga.sesiones()).toEqual([]);
    expect(recarga.porcentaje()).toBe(0);
  });

  it('descarta títulos vacíos, fracciones y duraciones fuera de rango', () => {
    const nueva = TestBed.createComponent(Nueva).componentInstance;
    for (const minutos of [4, 5.5, 181]) {
      nueva.formulario.patchValue({ titulo: 'Repasar', minutos });
      nueva.enviar();
    }
    nueva.formulario.patchValue({ titulo: '   ', minutos: 25 });
    nueva.enviar();
    expect(TestBed.inject(Plan).sesiones()).toHaveLength(3);
  });

  it('acepta los límites de duración y recupera lo añadido', () => {
    const vista = TestBed.createComponent(Nueva);
    vista.detectChanges();
    const nueva = vista.componentInstance;
    const modal = vista.nativeElement.querySelector('dialog');
    const cerrar = vi.fn();
    Object.defineProperty(modal, 'close', { value: cerrar });
    for (const minutos of [5, 180]) {
      nueva.formulario.patchValue({ titulo: '  Leer  ', minutos });
      nueva.enviar();
    }
    expect(cerrar).toHaveBeenCalledTimes(2);
    const lista = new Plan().sesiones();
    expect(lista).toHaveLength(5);
    expect(lista[0]).toMatchObject({ titulo: 'Leer', minutos: 180, hecha: false });
  });

  it('actualiza el filtro después de marcar y añadir', async () => {
    const vista = TestBed.createComponent(Agenda);
    const agenda = vista.componentInstance;
    agenda.filtro.set('Pendientes');
    agenda.plan.alternar(1);
    await vista.whenStable();
    expect(vista.nativeElement.querySelectorAll('li')).toHaveLength(1);
    agenda.mostrarTodas('Lectura');
    expect(agenda.filtro()).toBe('Todas');
  });

  it('recupera ejemplos ante JSON corrupto, campos inválidos o ids repetidos', () => {
    const s = { id: 1, titulo: 'Leer', minutos: 35, hecha: true };
    for (const valor of ['{', '[{}]', JSON.stringify([s, s])]) {
      localStorage.setItem('foco.plan.v1', valor);
      const plan = new Plan();
      expect(plan.aviso()).toBeTruthy();
      expect(plan.sesiones()).toHaveLength(3);
    }
  });

  it('mantiene los cambios en memoria cuando falla la escritura', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Almacenamiento bloqueado');
    });
    const plan = TestBed.inject(Plan);
    plan.agregar('Leer', 15);
    expect(plan.total()).toBe(105);
    expect(plan.aviso()).toBeTruthy();
  });

  it('conserva las sesiones antiguas y les asigna General', () => {
    const anterior = { id: 8, titulo: 'Repasar', hecha: true, minutos: 70 };
    localStorage.setItem('foco.plan.v1', JSON.stringify([anterior]));
    const plan = new Plan();
    expect(plan.sesiones()).toEqual([{ ...anterior, asignatura: 'General' }]);
    expect(plan.porcentaje()).toBe(100);
  });

  it('editar conserva el identificador, la posición y el estado', () => {
    const plan = new Plan();
    plan.editar(3, '  Repaso  ', 45, 'Redes');
    expect(new Plan().sesiones()[2]).toEqual({
      id: 3, titulo: 'Repaso', minutos: 45, hecha: true, asignatura: 'Redes',
    });
  });

  it('agrupa por materia y calcula el progreso de cada grupo', () => {
    const plan = new Plan();
    plan.agregar('Dibujar', 60, 'Diseño');
    const grupo = plan.porAsignatura().find(a => a.nombre === 'Diseño');
    expect(grupo).toMatchObject({ total: 80, hecho: 20, avance: 25 });
    expect(plan.restante()).toBe(130);
  });

  it('combina los dos filtros sin modificar el total', () => {
    const agenda = TestBed.createComponent(Agenda).componentInstance;
    agenda.asignatura.set('Diseño');
    agenda.filtro.set('Pendientes');
    expect(agenda.visibles()).toHaveLength(0);
    agenda.filtro.set('Hechas');
    expect(agenda.visibles()).toHaveLength(1);
    expect(agenda.plan.total()).toBe(90);
    agenda.mostrarTodas();
    expect(agenda.visibles()).toHaveLength(3);
  });

  it('el temporizador se pausa, se reanuda y se reinicia', () => {
    vi.useFakeTimers();
    const reloj = new Pomodoro();
    reloj.iniciar();
    vi.advanceTimersByTime(61000);
    reloj.pausar();
    vi.advanceTimersByTime(5000);
    expect(reloj.lectura()).toBe('23:59');
    reloj.iniciar();
    vi.advanceTimersByTime(1000);
    expect(reloj.lectura()).toBe('23:58');
    reloj.reiniciar();
    expect(reloj.lectura()).toBe('25:00');
    expect(reloj.bloques()).toBe(0);
  });

  it('un salto del reloj completa un único bloque y no cambia la agenda', () => {
    vi.useFakeTimers();
    const plan = new Plan();
    const reloj = new Pomodoro();
    reloj.iniciar();
    reloj.iniciar();
    vi.setSystemTime(Date.now() + 1500000);
    vi.advanceTimersByTime(1000);
    expect(reloj.lectura()).toBe('00:00');
    expect(reloj.activo()).toBe(false);
    expect(reloj.bloques()).toBe(1);
    expect(new Pomodoro().bloques()).toBe(1);
    expect(plan.estudiado()).toBe(20);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('recupera un bloque activo al recargar y respeta las pausas', () => {
    vi.useFakeTimers();
    const reloj = new Pomodoro();
    reloj.iniciar();
    reloj.ngOnDestroy();
    vi.setSystemTime(Date.now() + 120000);
    const recarga = new Pomodoro();
    expect(recarga.lectura()).toBe('23:00');
    recarga.pausar();
    vi.setSystemTime(Date.now() + 120000);
    expect(new Pomodoro().lectura()).toBe('23:00');
  });

  it('el descanso termina sin sumar bloques de estudio', () => {
    vi.useFakeTimers();
    const reloj = new Pomodoro();
    reloj.reiniciar('Descanso');
    expect(reloj.lectura()).toBe('05:00');
    reloj.iniciar();
    vi.setSystemTime(Date.now() + 301000);
    vi.advanceTimersByTime(500);
    expect(reloj.finalizado()).toBe(true);
    expect(reloj.bloques()).toBe(0);
  });
});
