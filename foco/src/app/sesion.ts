export interface Sesion {
  id: number;
  titulo: string;
  minutos: number;
  hecha: boolean;
}

export const ejemplo: Sesion[] = [
  { id: 1, titulo: 'Repasar las rutas de Angular', minutos: 30, hecha: false },
  { id: 2, titulo: 'Practicar formularios', minutos: 40, hecha: false },
  { id: 3, titulo: 'Crear el primer componente', minutos: 20, hecha: true },
];

export function esSesion(valor: unknown): valor is Sesion {
  if (!valor || typeof valor !== 'object') return false;
  const s = valor as Partial<Sesion>;
  return typeof s.id === 'number' && Number.isSafeInteger(s.id) && s.id > 0
    && typeof s.titulo === 'string' && s.titulo.trim().length >= 3 && s.titulo.length <= 60
    && typeof s.minutos === 'number' && Number.isInteger(s.minutos)
    && s.minutos >= 5 && s.minutos <= 180 && typeof s.hecha === 'boolean';
}
