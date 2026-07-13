const contenedor = document.getElementById("productos");
const buscador = document.getElementById("buscar");
const panelCarrito = document.getElementById("panelCarrito");
const fondoOscuro = document.getElementById("fondoOscuro");
const btnCarrito = document.getElementById("btnCarrito");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const btnVaciar = document.getElementById("vaciar");
const btnWhatsapp = document.getElementById("whatsapp");
let categoriaActual = "Todos";
/* ===========================
   DIBUJAR PRODUCTOS
=========================== */
function mostrarProductos(lista) {
contenedor.innerHTML = "";

if (lista.length === 0) {

    contenedor.innerHTML = `
    <div style="grid-column:1/-1;text-align:center;padding:60px;">
        <h2>No se encontraron productos</h2>
    </div>
    `;

    return;
}

lista.forEach(producto => {

    contenedor.innerHTML += `

    <article class="card">

        <img
            src="${producto.imagen}"
            alt="${producto.nombre}">

        <div class="info">

            <h3>${producto.nombre}</h3>

            <p>${producto.descripcion}</p>

            <div class="precio">

                $${producto.precio.toFixed(2)}

            </div>

            <button
                onclick="agregarProducto(${producto.id})">

                <i class="fa fa-cart-plus"></i>

                Agregar al pedido

            </button>

        </div>

    </article>

    `;

});

}
/* ===========================
   FILTROS
=========================== */
window.filtrar = function(categoria){
categoriaActual = categoria;

document
    .querySelectorAll("nav button")
    .forEach(btn => btn.classList.remove("activo"));

const boton = [...document.querySelectorAll("nav button")]
    .find(btn => btn.textContent.trim() === categoria);

if(boton){
    boton.classList.add("activo");
}

buscador.value = "";

mostrarProductos(filtrarCategoria(categoria));

}
/* ===========================
   BUSCADOR
=========================== */
buscador.addEventListener("keyup", e=>{
const texto = e.target.value.trim();

if(texto===""){

    mostrarProductos(filtrarCategoria(categoriaActual));

    return;

}

const lista = buscarProductos(texto);

if(categoriaActual==="Todos"){

    mostrarProductos(lista);

}else{

    mostrarProductos(

        lista.filter(p=>p.categoria===categoriaActual)

    );

}

});
/* ===========================
   CARRITO LATERAL
=========================== */
btnCarrito.addEventListener("click",()=>{
panelCarrito.classList.add("abierto");

fondoOscuro.classList.add("visible");

});
cerrarCarrito.addEventListener("click",cerrarPanel);
fondoOscuro.addEventListener("click",cerrarPanel);
function cerrarPanel(){
panelCarrito.classList.remove("abierto");

fondoOscuro.classList.remove("visible");

}
/* ===========================
   BOTONES
=========================== */
btnVaciar.addEventListener("click",vaciarCarrito);
btnWhatsapp.addEventListener("click",enviarWhatsApp);
/* ===========================
   CARGA INICIAL
=========================== */
document.addEventListener("DOMContentLoaded",()=>{
mostrarProductos(productos);

actualizarCarrito();

});