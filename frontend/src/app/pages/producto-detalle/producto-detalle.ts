import { Component, inject, input, signal, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoApi } from '../../services/producto-api';
import { EstadoStockPipe } from '../../pipes/estado-stock-pipe';

@Component({
  selector: 'app-producto-detalle',
  imports: [CurrencyPipe, RouterLink, EstadoStockPipe],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  private api = inject(ProductoApi);
  private router = inject(Router);

  id = input.required<string>();

  producto = signal<Producto | null>(null);
  cargando = signal(true);
  eliminando = signal(false);
  error = signal<string | null>(null);
  errorEliminar = signal<string | null>(null);

  ngOnInit(): void {
    this.api.obtener(Number(this.id())).subscribe({
      next: producto => {
        this.producto.set(producto);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el producto.');
        this.cargando.set(false);
      }
    });
  }

  eliminar(): void {
    const producto = this.producto();

    if (!producto || this.eliminando()) return;

    if (!confirm(`¿Desea eliminar ${producto.nombre}?`)) return;

    this.eliminando.set(true);
    this.errorEliminar.set(null);

    this.api.eliminar(producto.id).subscribe({
      next: () => {
        this.router.navigate(['/productos']);
      },
      error: () => {
        this.errorEliminar.set('No se pudo eliminar el producto.');
        this.eliminando.set(false);
      }
    });
  }
}