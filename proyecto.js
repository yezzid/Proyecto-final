const sonidoCompra = new Audio('sonido-compra.mp3');
const dCant = document.getElementById("cant");
const dTotal = document.getElementById("total");
const buscador = document.getElementById("buscador"); 
const notificacion = document.getElementById("notificacion");
const botonesFiltro = document.querySelectorAll(".btn-filtro");

let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];

const actualizarInterfaz = () => {
    const totalCantidad = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    const totalDinero = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

    if(dCant) dCant.innerText = totalCantidad;
    if(dTotal) dTotal.innerText = totalDinero.toLocaleString();
    
    const contadorIcono = document.getElementById('cart-count');
    if(contadorIcono) contadorIcono.innerText = totalCantidad;

    localStorage.setItem('miCarrito', JSON.stringify(carrito));
};

const mostrarNotificacion = (nombreLibro) => {
    notificacion.innerText = `📖 ¡${nombreLibro} añadido !`;
    notificacion.classList.remove("hidden");
    setTimeout(() => notificacion.classList.add("hidden"), 2500);
};

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-comprar")) {
        const libroInfo = {
            titulo: e.target.getAttribute("data-n"),
            precio: parseInt(e.target.getAttribute("data-p")),
            autor: e.target.getAttribute("data-a") || "Autor Desconocido",
            imagen: e.target.getAttribute("data-i") || "https://placeholder.com",
            cantidad: 1
        };

        const existe = carrito.find(item => item.titulo === libroInfo.titulo);
        if (existe) {
            existe.cantidad++;
        } else {
            carrito.push(libroInfo);
        }

        sonidoCompra.currentTime = 0;
        sonidoCompra.play().catch(() => console.log("Audio esperando interacción"));
        mostrarNotificacion(libroInfo.titulo);

        actualizarInterfaz();
    }
});

const filtrarLibros = () => {
    const termino = buscador ? buscador.value.toLowerCase() : "";
    
    const botonActivo = document.querySelector(".btn-filtro.active");
    const catSeleccionada = botonActivo ? botonActivo.getAttribute("data-cat") : "todos";
    
    const libros = document.querySelectorAll(".libro");

    libros.forEach(libro => {
        const titulo = libro.querySelector("h3").innerText.toLowerCase();
        const autor = libro.querySelector(".autor").innerText.toLowerCase();
        
        const catLibro = libro.getAttribute("data-categoria") || "";

        const coincideBusqueda = titulo.includes(termino) || autor.includes(termino);
        const coincideCat = catSeleccionada === "todos" || catLibro === catSeleccionada;

        libro.classList.toggle("hidden-libro", !(coincideBusqueda && coincideCat)); 


    });
};

botonesFiltro.forEach(boton => {
    boton.onclick = () => {
        const anterior = document.querySelector(".btn-filtro.active");
        if (anterior) anterior.classList.remove("active");
        
        boton.classList.add("active");
        filtrarLibros();
    };
});

if (buscador) {
    buscador.addEventListener('input', filtrarLibros);
}



















