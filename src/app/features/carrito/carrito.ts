import { Component, inject } from '@angular/core';
import { CarritoService } from '../../core/carrito.service';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './carrito.html',
  styleUrl: './carrito.scss',
})
export class Carrito {
  private carrito = inject(CarritoService);
  items$ = this.carrito.items$;
  get total() {
    return this.carrito.total();
  }
  cambiar(id: number, cantidad: number) {
    this.carrito.cambiarCantidad(id, cantidad || 1);
  }
  quitar(id: number) {
    this.carrito.quitar(id);
  }
  vaciar() {
    this.carrito.vaciar();
  }
  pagar() {
    alert('Simulación de pago exitosa 🎉');
    this.carrito.vaciar();
  }
}
