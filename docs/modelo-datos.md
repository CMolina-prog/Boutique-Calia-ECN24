# Modelo de datos - Boutique Calia

## Base de datos

Nombre: boutique_calia

El sistema utiliza una base de datos documental MongoDB
para organizar la información de los productos, categorías
y ventas de Boutique Calia.

## Colección: productos

Almacena los productos disponibles en el inventario,
sus precios, existencias y características.

Ejemplo:

```json
{
  "_id": 1,
  "nombre": "Blusa floral",
  "precioBase": 8500,
  "stock": 10,
  "categoriaId": 1,
  "tipo": "prenda",
  "descripcion": "Talla M"
}
```

## Colección: categorias

Permite clasificar los productos y mantener un
inventario organizado.

Ejemplo:

```json
{
  "_id": 1,
  "nombre": "Blusas",
  "estado": "activa"
}
```

## Colección: ventas

Registra las ventas realizadas, el producto asociado,
la cantidad, la fecha y el estado de la venta.

Ejemplo:

```json
{
  "_id": 1,
  "productoId": 1,
  "cantidad": 2,
  "estado": "pagada",
  "fecha": "2026-11-01"
}
```

## Relaciones entre colecciones

- Categorías y productos (1:N): relación por referencia
  mediante categoriaId, para evitar duplicar los datos
  de cada categoría.

- Productos y ventas (1:N): relación por referencia
  mediante productoId, para identificar el producto
  asociado a cada venta.

## Reglas de datos

- Cada documento posee un identificador único.
- Los precios deben ser mayores que cero.
- Las existencias no pueden ser negativas.
- Los productos deben estar asociados a una categoría existente.
- Las ventas deben estar asociadas a un producto existente.
- Las cantidades de venta deben ser mayores que cero.

## Justificación

Se utiliza un modelo por referencias porque permite
organizar la información, reducir la duplicación de datos
y facilitar su actualización.

Los identificadores numéricos mantienen la correspondencia
con los datos utilizados en el prototipo de JSON Server.

En el Avance 2, JSON Server funciona como API simulada,
mientras que MongoDB representa el modelo de persistencia
propuesto para el sistema.