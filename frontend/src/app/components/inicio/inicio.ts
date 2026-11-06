import { Component } from '@angular/core';
import type { Producto } from '../../models/producto';

@Component({selector:'app-inicio', standalone:true, templateUrl:'./inicio.html', styleUrl:'./inicio.css'})
export class Inicio {
  readonly nombreProyecto = 'Boutique Calia';
  readonly descripcion = 'Un espacio para organizar prendas, accesorios y ventas de nuestra tienda.';
  readonly productoEjemplo: Producto = {
    id:1, nombre:'Blusa floral', precioBase:8500, stock:10,
    categoriaId:1, tipo:'prenda', descripcion:'Talla M'
  };
  get resumenInventario(): string {
    return `${this.productoEjemplo.nombre}: ${this.productoEjemplo.stock} unidades disponibles`;
  }
}
