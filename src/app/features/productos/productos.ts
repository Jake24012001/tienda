import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductosService } from '../../core/productos.service';
import { CarritoService } from '../../core/carrito.service';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
})
export class Productos {
  private productosSrv = inject(ProductosService);
  private carrito = inject(CarritoService);

  productos$ = this.productosSrv.listar();

  agregar(p: any) {
    this.carrito.agregar(p, 1);
  }
}
