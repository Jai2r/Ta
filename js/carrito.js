let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
/* ===========================
   GUARDAR
=========================== */
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}
/* ===========================
   AGREGAR PRODUCTO
=========================== */
function agregarProducto(id) {
const producto = obtenerProducto(id);

if (!producto) return;

const existente = carrito.find(item => item.id === id);

if (existente) {

    existente.cantidad++;

} else {

    carrito.push({
        ...producto,
        cantidad: 1
    });

}

actualizarCarrito();

}
/* ===========================
   AUMENTAR
=========================== */
function aumentarCantidad(id){
const item = carrito.find(p=>p.id===id);

if(item){

    item.cantidad++;

    actualizarCarrito();

}

}
/* ===========================
   DISMINUIR
=========================== */
function disminuirCantidad(id){
const item = carrito.find(p=>p.id===id);

if(!item) return;

item.cantidad--;

if(item.cantidad<=0){

    carrito = carrito.filter(p=>p.id!==id);

}

actualizarCarrito();

}
/* ===========================
   ELIMINAR
=========================== */
function eliminarProducto(id){
carrito = carrito.filter(p=>p.id!==id);

actualizarCarrito();

}
/* ===========================
   VACIAR
=========================== */
function vaciarCarrito(){
if(!confirm("¿Vaciar el carrito?")) return;

carrito=[];

actualizarCarrito();

}
/* ===========================
   TOTAL
=========================== */
function calcularTotal(){
return carrito.reduce((total,item)=>{

    return total + item.precio*item.cantidad;

},0);

}
/* ===========================
   CONTADOR
=========================== */
function calcularCantidad(){
return carrito.reduce((t,item)=>{

    return t+item.cantidad;

},0);

}
/* ===========================
   DIBUJAR CARRITO
=========================== */
function actualizarCarrito(){
guardarCarrito();

const lista=document.getElementById("listaCarrito");

const contador=document.getElementById("contador");

const total=document.getElementById("total");

contador.textContent=calcularCantidad();

total.textContent=calcularTotal().toFixed(2);

if(carrito.length===0){

    lista.innerHTML=`

    <div style="text-align:center;padding:40px;color:#777">

    <i class="fa-solid fa-cart-shopping"
    style="font-size:55px;margin-bottom:15px;"></i>

    <p>Tu carrito está vacío</p>

    </div>

    `;

    return;

}

lista.innerHTML=carrito.map(item=>`

${item.nombre}
$${item.precio.toFixed(2)} × ${item.cantidad}
−
${item.cantidad}
`).join("");
}
/* ===========================
   WHATSAPP
=========================== */
function enviarWhatsApp(){
if(carrito.length===0){

    alert("Agrega productos al pedido.");

    return;

}

let mensaje="🍔 *TARTAROS*\n\n";

carrito.forEach(item=>{

    mensaje+=`• ${item.nombre} x${item.cantidad} - $${(item.precio*item.cantidad).toFixed(2)}\n\n`;

});

mensaje+="\n\n";

mensaje+=`*TOTAL:* $${calcularTotal().toFixed(2)}`;

// Cambia el número por el del negocio
const telefono="593981072052";

const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
window.open(url,"_blank");

}
/* ===========================
   INICIALIZAR
=========================== */
document.addEventListener("DOMContentLoaded",()=>{
actualizarCarrito();

});
