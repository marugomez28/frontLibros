import { Routes } from '@angular/router';
import { LibroList } from './pages/libro-list/libro-list';
import { LibroForm } from './pages/libro-form/libro-form';

export const routes: Routes = [
  { path: '', component: LibroList },
  { path: 'libros/nuevo', component: LibroForm },
  { path: 'libros/editar/:id', component: LibroForm },
    { path: '**', redirectTo: '' }
];
