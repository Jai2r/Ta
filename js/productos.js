const productos = [
{
    id:1,
    nombre:"Hamburguesa Sencilla",
    categoria:"Hamburguesas",
    precio:2.00,
    descripcion:"Pan, Carne 100% de res, tomate, lechuga y salsas.",
    imagen:"img/i.jpg"
},
{
    id:2,
    nombre:"Doble Tártaros",
    categoria:"Hamburguesas",
    precio:3.00,
    descripcion:"Pan, doble carne, tomate, lechuga y salsas.",
    imagen:"img/i.jpg"
},
{
    id:3,
    nombre:"Triple Tártaros",
    categoria:"Hamburguesas",
    precio:4.00,
    descripcion:"Pan, triple carne, tomate, lechuga y salsas.",
    imagen:"img/i.jpg"
},
{
    id:4,
    nombre:"Completa Tártaros",
    categoria:"Hamburguesas",
    precio:4.25,
    descripcion:"Pan, carne, tomate, lechuga, salsas, huevo, queso cheddar y papas.",
    imagen:"img/i.jpg"
},
{
    id:5,
    nombre:"Super Completa Tártaros",
    categoria:"Hamburguesas",
    precio:5.25,
    descripcion:"Pan, carne, tomate, lechuga, salsas, huevo, queso cheddar, tocino y papas.",
    imagen:"img/i.jpg"
},
{
    id:6,
    nombre:"Espartana",
    categoria:"Hamburguesas",
    precio:6.00,
    descripcion:"Pan, carne, tomate, lechuga, salsas, cebolla caramelizada, queso cheddar, jamón, tocino y papas.",
    imagen:"img/i.jpg"
},
{
    id:7,
    nombre:"Olimpus",
    categoria:"Hamburguesas",
    precio:5.50,
    descripcion:"Pan, carne, tomate, lechuga, salsas, queso cheddar, queso mozzarella, jamón, tocino y papas.",
    imagen:"img/i.jpg"
},
{
    id:8,
    nombre:"Titanes",
    categoria:"Hamburguesas",
    precio:4.50,
    descripcion:"Pan, carne, tomate, lechuga, salsas, queso cheddar picante, salsa especial.",
    imagen:"img/i.jpg"
},
{
    id:9,
    nombre:"Hawaiana",
    categoria:"Hamburguesas",
    precio:4.50,
    descripcion:"Pan, carne, tomate, lechuga, salsas, piña al carbón.",
    imagen:"img/i.jpg"
},
{
    id:10,
    nombre:"Papi Pollo",
    categoria:"Papas",
    precio:2.75,
    descripcion:"Papas crujientes con sal, salsas y pollo crujiente.",
    imagen:"img/papas.jpg"
},
{
    id:11,
    nombre:"Papi Carne",
    categoria:"Papas",
    precio:2.75,
    descripcion:"Papas crujientes, salsas y carne de hamburguesa.",
    imagen:"img/papas.jpg"
},
{
    id:12,
    nombre:"Salchipapa",
    categoria:"Papas",
    precio:2.00,
    descripcion:"Papas crujientes, salsas y salchichas.",
    imagen:"img/papas.jpg"
},
{
    id:13,
    nombre:"Papi Huevo",
    categoria:"Papas",
    precio:2.00,
    descripcion:"Papas crujientes, salsas y huevo frito.",
    imagen:"img/papas.jpg"
},
{
    id:14,
    nombre:"Papa Tuca Tártaros",
    categoria:"Papas",
    precio:4.75,
    descripcion:"Papas crujientes, salsas, salchichas, huevo frito y carne de hamburguesa.",
    imagen:"img/papas.jpg"
},
{
    id:15,
    nombre:"Papa Super Tuca Tártaros",
    categoria:"Papas",
    precio:7.00,
    descripcion:"Papas crujientes, salsas, salchichas, huevo frito, carne de hamburguesa y pollo frito.",
    imagen:"img/papas.jpg"
},
{
    id:16,
    nombre:"Papa Bomberman Tártaros",
    categoria:"Papas",
    precio:12.00,
    descripcion:"Papas crujientes, salsas, salchichas, doble carne de hamburguesas, doble pollo frito, tocino y queso cheddar.",
    imagen:"img/papas.jpg"
},
{
    id:17,
    nombre:"Clásico",
    categoria:"Hot Dogs",
    precio:3.00,
    descripcion:"Pan, salchicha, aderesos y papas trituradas.",
    imagen:"img/coca.jpg"
},
{
    id:18,
    nombre:"Especial",
    categoria:"Hot Dogs",
    precio:5.50,
    descripcion:"Pan, salchicha, aderesos, papas trituradas, queso cheddar y papas fritas.",
    imagen:"img/coca.jpg"
},
{
    id:19,
    nombre:"Chuleta",
    categoria:"Parrilla",
    precio:4.75,
    descripcion:"Chuleta acompañada de arroz, menestra, ensalada y papas.",
    imagen:"img/coca.jpg"
},
{
    id:20,
    nombre:"Carne",
    categoria:"Parrilla",
    precio:4.75,
    descripcion:"Carne acompañada de arroz, menestra, ensalada y papas.",
    imagen:"img/i.jpg"
},
{
    id:21,
    nombre:"Pollo",
    categoria:"Parrilla",
    precio:4.75,
    descripcion:"Pollo acompañada de arroz, menestra, ensalada y papas.",
    imagen:"img/coca.jpg"
},
{
    id:22,
    nombre:"Parrillada para compartir",
    categoria:"Parrilla",
    precio:15.75,
    descripcion:"Arroz, menestra, 3 proteínas, chorizo, ensalada y papas.",
    imagen:"img/coca.jpg"
},
{
    id:23,
    nombre:"Coca-Cola",
    categoria:"Bebidas",
    precio:1.99,
    descripcion:"Bebida gaseosa de 500 ml.",
    imagen:"img/coca.jpg"
},
{
    id:24,
    nombre:"Nuggets de Pollo",
    categoria:"Extras",
    precio:4.49,
    descripcion:"8 nuggets de pollo con salsa BBQ.",
    imagen:"img/nuggets.jpg"
}
];
function obtenerProducto(id){
return productos.find(p=>p.id===id);

}
function buscarProductos(texto){
texto=texto.toLowerCase();

return productos.filter(p=>

    p.nombre.toLowerCase().includes(texto) ||

    p.descripcion.toLowerCase().includes(texto)

);

}
function filtrarCategoria(categoria){
if(categoria==="Todos") return productos;

return productos.filter(p=>p.categoria===categoria);

}
