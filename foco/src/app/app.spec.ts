import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Agenda } from './agenda';
import { Duracion } from './duracion';
import { Nueva } from './nueva';
import { Plan } from './plan';

describe('Foco', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  afterEach(() => {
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
      nueva.formulario.setValue({ titulo: 'Repasar', minutos });
      nueva.enviar();
    }
    nueva.formulario.setValue({ titulo: '   ', minutos: 25 });
    nueva.enviar();
    expect(TestBed.inject(Plan).sesiones()).toHaveLength(3);
  });

  it('acepta los límites de duración y recupera lo añadido', () => {
    const nueva = TestBed.createComponent(Nueva).componentInstance;
    for (const minutos of [5, 180]) {
      nueva.formulario.setValue({ titulo: '  Leer  ', minutos });
      nueva.enviar();
    }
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
    agenda.mostrarNueva('Lectura');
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
});
