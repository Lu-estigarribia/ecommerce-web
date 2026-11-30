import{
    obtenerCarrito
}from "./storage.js";

import{
    actualizarcontador
}from "./ui.js";

document.addEventListener("DOMContentLoaded", () =>{
    const carrito=obtenerCarrito();
    actualizarcontador(carrito);
});