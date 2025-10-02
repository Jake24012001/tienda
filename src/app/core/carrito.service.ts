import { computed, effect, Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ItemCarrito, Producto } from './models';

const STORAGE_KEY = 'carrito_v1';

@Injectable({
  providedIn: 'root',
})
export class CarritoService {
  private itemsSubject = new BehaviorSubject<ItemCarrito[]>(this.cargar());
  items$ = this.itemsSubject.asObservable();

  itemsSig = signal<ItemCarrito[]>(this.cargar());
  totalSig = computed(() => this.itemsSig().reduce((acc, i) => acc + i.subtotal, 0));

  constructor() {
    this.items$.subscribe((arr) => this.itemsSig.set(arr));

    effect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSig())));
  }

  private cargar(): ItemCarrito[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private emitir(arr: ItemCarrito[]) {
    this.itemsSubject.next(arr);
  }

  agregar(producto: Producto, cantidad = 1) {
    const arr = [...this.itemsSubject.value];
    const idx = arr.findIndex((i) => i.producto.id === producto.id);
    if (idx >= 0) {
      const nuevo = { ...arr[idx] };
      nuevo.cantidad += cantidad;
      nuevo.subtotal = +(nuevo.cantidad * nuevo.producto.precio).toFixed(2);
      arr[idx] = nuevo;
    } else {
      arr.push({
        producto,
        cantidad,
        subtotal: +(cantidad * producto.precio).toFixed(2),
      });
    }
    this.emitir(arr);
  }

  quitar(idProducto: number) {
    const arr = this.itemsSubject.value.filter((i) => i.producto.id !== idProducto);
    this.emitir(arr);
  }
  cambiarCantidad(idProducto: number, cantidad: number) {
    const arr = this.itemsSubject.value.map((i) => {
      if (i.producto.id !== idProducto) return i;
      const cant = Math.max(1, cantidad);
      return {
        ...i,
        cantidad: cant,
        subtotal: +(cant * i.producto.precio).toFixed(2),
      };
    });
    this.emitir(arr);
  }
  vaciar() {
    this.emitir([]);
  }
  total() {
    return this.itemsSubject.value.reduce((acc, i) => acc + i.subtotal, 0);
  }
}
