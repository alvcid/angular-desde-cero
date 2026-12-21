import { Routes } from '@angular/router';
import { Agenda } from './agenda';
import { Progreso } from './progreso';

export const routes: Routes = [
  { path: '', redirectTo: 'plan', pathMatch: 'full' },
  { path: 'plan', component: Agenda, title: 'Mi plan · Foco' },
  { path: 'progreso', component: Progreso, title: 'Progreso · Foco' },
  { path: '**', redirectTo: 'plan' },
];
