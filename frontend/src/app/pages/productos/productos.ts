import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoApi } from '../../services/producto-api';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, ProductoTarjeta],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  private api = inject(ProductoApi);
  private router = inject(Router);

  productos = signal<Producto[]>([]);
  cargando = signal(true);
  error = signal<string | null>(null);
  busqueda = signal('');

  filtrados = computed(() =>
    this.productos().filter(p =>
      p.nombre.toLowerCase().includes(
        this.busqueda().toLowerCase()
      )
    )
  );

  stockBajo = computed(() =>
    this.productos().filter(p => p.stock <= 5).length
  );

  ngOnInit(): void {
    this.api.listar().subscribe({
      next: productos => {
        this.productos.set(productos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/productos', id]);
  }
}