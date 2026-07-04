import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { ListadoProductos } from './components/listado-productos/listado-productos';

export const routes: Routes = [
  { path: '', component: Inicio},
  { path: 'productos', component: ListadoProductos},
  { path: '**', redirectTo: ''}
];
