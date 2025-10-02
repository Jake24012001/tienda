import { Routes } from '@angular/router';
import { Productos } from './features/productos/productos';
import { Carrito } from './features/carrito/carrito';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: 'productos', component: Productos },
  { path: 'carrito', component: Carrito },
  { path: '**', redirectTo: 'productos' },
];
