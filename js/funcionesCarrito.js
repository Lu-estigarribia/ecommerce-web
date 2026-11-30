import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { 
    actualizarContador, 
    mostrarMensaje 
} from "./ui.js";


export const agregarAlCarrito = (producto) => {
    const carrito=obtenerCarrito();
    carrito.push(producto);

    guardarCarrito(carrito);

    //experiencia del usuario
    actualizarContador(carrito);
    mostrarMensaje("Producto agregado con exito");
};

export const eliminarProducto = (indice) => {
    const carrito=obtenerCarrito();
    carrito.splice(indice, 1);

    guardarCarrito(carrito);

    actualizarContador(carrito);
    mostrarMensaje("Producto eliminado con exito");
};

export const vaciarCarrito = () => {
    vaciarCarritoStorage();
    actualizarContador([]);
    mostrarMensaje("Carrito vacio");
};
