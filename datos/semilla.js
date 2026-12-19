const base = db.getSiblingDB("boutique_calia");

const categorias = [
  { _id: 1, nombre: "Blusas", estado: "activa" },
  { _id: 2, nombre: "Pantalones", estado: "activa" },
  { _id: 3, nombre: "Vestidos", estado: "activa" },
  { _id: 4, nombre: "Bolsos", estado: "activa" },
  { _id: 5, nombre: "Joyería", estado: "inactiva" }
];

const productos = [
  {
    _id: 1,
    nombre: "Blusa floral",
    precioBase: 8500,
    stock: 10,
    categoriaId: 1,
    tipo: "prenda",
    descripcion: "Talla M"
  },
  {
    _id: 2,
    nombre: "Pantalón recto",
    precioBase: 12000,
    stock: 4,
    categoriaId: 2,
    tipo: "prenda"
  },
  {
    _id: 3,
    nombre: "Vestido midi",
    precioBase: 18000,
    stock: 5,
    categoriaId: 3,
    tipo: "prenda"
  },
  {
    _id: 4,
    nombre: "Bolso pequeño",
    precioBase: 9500,
    stock: 6,
    categoriaId: 4,
    tipo: "accesorio"
  },
  {
    _id: 5,
    nombre: "Collar dorado",
    precioBase: 4500,
    stock: 12,
    categoriaId: 5,
    tipo: "accesorio"
  },
  {
    _id: 6,
    nombre: "Blusa blanca",
    precioBase: 7500,
    stock: 8,
    categoriaId: 1,
    tipo: "prenda"
  },
  {
    _id: 7,
    nombre: "Vestido casual",
    precioBase: 15000,
    stock: 3,
    categoriaId: 3,
    tipo: "prenda"
  },
  {
    _id: 8,
    nombre: "Bolso negro",
    precioBase: 11000,
    stock: 7,
    categoriaId: 4,
    tipo: "accesorio"
  }
];

const ventas = [
  {
    _id: 1,
    productoId: 1,
    cantidad: 2,
    estado: "pagada",
    fecha: "2026-11-01"
  },
  {
    _id: 2,
    productoId: 2,
    cantidad: 1,
    estado: "pendiente",
    fecha: "2026-11-02"
  },
  {
    _id: 3,
    productoId: 3,
    cantidad: 1,
    estado: "pagada",
    fecha: "2026-11-03"
  },
  {
    _id: 4,
    productoId: 4,
    cantidad: 2,
    estado: "cancelada",
    fecha: "2026-11-04"
  },
  {
    _id: 5,
    productoId: 5,
    cantidad: 3,
    estado: "pagada",
    fecha: "2026-11-05"
  }
];

function cargarDatos(coleccion, documentos) {
  documentos.forEach(documento => {
    coleccion.updateOne(
      { _id: documento._id },
      { $setOnInsert: documento },
      { upsert: true }
    );
  });
}

cargarDatos(base.categorias, categorias);
cargarDatos(base.productos, productos);
cargarDatos(base.ventas, ventas);

print("Datos iniciales de Boutique Calia cargados.");

print("Categorías: " + base.categorias.countDocuments());
print("Productos: " + base.productos.countDocuments());
print("Ventas: " + base.ventas.countDocuments());