import { Injectable } from '@angular/core';
import { Producto } from './models';
import { delay, of } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ProductosService {
  private data: Producto[] = [
    { id: 1, nombre: 'Teclado mecánico', precio: 39.9 },
    { id: 2, nombre: 'Mouse gamer', precio: 19.5 },
    { id: 3, nombre: 'Headset USB', precio: 29.0 },
    { id: 4, nombre: 'Webcam HD', precio: 25.0 },
  ];
  listar() {
    return of(this.data).pipe(delay(3000));
  }
  porId(id: number) {
    return of(this.data.find((p) => p.id === id) ?? null).pipe(delay(200));
  }
}
