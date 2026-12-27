export const asignaturas = [
  { nombre: 'Desarrollo web', icono: 'codigo', color: 'violeta' },
  { nombre: 'Bases de datos', icono: 'datos', color: 'azul' },
  { nombre: 'Diseño', icono: 'pluma', color: 'coral' },
  { nombre: 'Matemáticas', icono: 'suma', color: 'ambar' },
  { nombre: 'Redes', icono: 'red', color: 'verde' },
  { nombre: 'General', icono: 'libro', color: 'gris' },
] as const;

export type Asignatura = typeof asignaturas[number]['nombre'];

export interface Sesion {
  id: number;
  titulo: string;
  minutos: number;
  hecha: boolean;
  asignatura: Asignatura;
}

export const ejemplo: Sesion[] = [
  { id: 1, titulo: 'Repasar las rutas de Angular', minutos: 30, hecha: false, asignatura: 'Desarrollo web' },
  { id: 2, titulo: 'Practicar consultas SQL', minutos: 40, hecha: false, asignatura: 'Bases de datos' },
  { id: 3, titulo: 'Diseñar un prototipo móvil', minutos: 20, hecha: true, asignatura: 'Diseño' },
];

export function materia(nombre: Asignatura) {
  return asignaturas.find(a => a.nombre === nombre)!;
}

export function esSesion(valor: unknown): valor is Sesion {
  if (!valor || typeof valor !== 'object') return false;
  const s = valor as Partial<Sesion>;
  return typeof s.id === 'number' && Number.isSafeInteger(s.id) && s.id > 0
    && typeof s.titulo === 'string' && s.titulo.replace(/\s/g, '').length >= 3 && s.titulo.length <= 60
    && typeof s.minutos === 'number' && Number.isInteger(s.minutos)
    && s.minutos >= 5 && s.minutos <= 180 && typeof s.hecha === 'boolean'
    && asignaturas.some(a => a.nombre === s.asignatura);
}
