function renderizarCarrito() {
    const contenedor = document.getElementById('items-carrito');
    const carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    let total = 0;

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="tarjeta-vacia">
                <div class="icono-gigante">📖✨</div>
                <h2>Tu estantería está esperando</h2>
                <p>Parece que aún no has elegido tu próxima aventura.</p>
                <a href="proyecto.html" class="btn-continuar-comprando">Explorar Libros</a>
            </div>
        `;
        document.getElementById('total-precio').innerText = "$0";
        document.getElementById('total-final').innerText = "$0";
        return;
    }

    contenedor.innerHTML = ''; 

    carrito.forEach((item, index) => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        contenedor.innerHTML += `
            <div class="item-fila">
                <img src="${item.imagen}" alt="${item.titulo}" class="img-carrito">
                <div class="info-libro">
                    <h4>${item.titulo}</h4>
                    <p>${item.autor}</p>
                    <p class="precio-unitario">$${item.precio.toLocaleString()}</p>
                </div>
                <div class="controles">
                    <button onclick="cambiarCantidad(${index}, -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad(${index}, 1)">+</button>
                </div>
                <div class="subtotal-item">
                    $${subtotal.toLocaleString()}
                </div>
                <button class="btn-eliminar" onclick="eliminarProducto(${index})">🗑️</button>
            </div>
        `;
    });

    document.getElementById('total-precio').innerText = `$${total.toLocaleString()}`;
    document.getElementById('total-final').innerText = `$${total.toLocaleString()}`;
}

window.cambiarCantidad = function(index, cambio) {
    let carrito = JSON.parse(localStorage.getItem('miCarrito'));
    carrito[index].cantidad += cambio;
    if (carrito[index].cantidad <= 0) { carrito.splice(index, 1); }
    localStorage.setItem('miCarrito', JSON.stringify(carrito));
    renderizarCarrito();
}

window.eliminarProducto = function(index) {
    let carrito = JSON.parse(localStorage.getItem('miCarrito'));
    carrito.splice(index, 1);
    localStorage.setItem('miCarrito', JSON.stringify(carrito));
    renderizarCarrito();
}


const librosDisponibles = [
    { titulo: "Angeles y Demonios", autor: "", precio: 39000, img: "https://images.cdn2.buscalibre.com/fit-in/360x360/50/9b/509bbc602a32ae0f42c70878c0725835.jpg" },
    { titulo: "Cien años de soledad", autor: "Gabriel García Márquez", precio: 38000, img: "https://images.cdn3.buscalibre.com/fit-in/360x360/61/8d/618d227e8967274cd9589a549adff52d.jpg" },
    { titulo: "El Código del Dinero", autor: "T. Harv Eker", precio: 35000, img: "https://images.cdn3.buscalibre.com/fit-in/360x360/eb/45/eb45de5efe0fb0f30b214855abdf0a83.jpg" },
    { titulo: "El Principito", autor: "Antoine de Saint-Exupéry", precio: 25000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTLKK_rYJSW7M8sXdNI7aTjGFc9Ho2oyvezw&s" },
    { titulo:"El Alquimista", autor:"paulo coelho",precio: 32000,img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0fu1DiLxwD34XFhlFpPUa5d_NgH5ibmyF9A&s"},
    { titulo: "La Casa de los Espíritus", autor: "Isabel Allende", precio: 39000, img: "https://images.cdn1.buscalibre.com/fit-in/360x360/25/47/25472b9f9eddbd4ece5a28cb249cc166.jpg" },
    {titulo: "El hombre mas rico de Babilonia ", autor: "George S. Clason", precio: 32000, img: "https://imagessl0.casadellibro.com/a/l/t5/00/9788491115700.jpg" },
    {titulo:"Don Quijote de la Mancha", autor:"Miguel de Cervantes", precio: 45000, img: "https://images.cdn1.buscalibre.com/fit-in/360x360/a6/18/a618be10eae5c2a608ec6e22e6917e29.jpg" },
    {titulo:"La psicologia del dinero", autor:"Morgan Housel", precio: 44000, img: "https://covers.odilo.io/public/OdiloPlace_Grupo_Planeta/9788408247265_ORIGINAL.jpg" },
    {titulo:"Los miserables", autor:"Victor Hugo", precio: 50000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDYj9sJhuhRsZwNt5xsD6uZ-A5zgDFNg1veQ&s" },
    {titulo:"El psicoanalista", autor:"john katzenbach", precio: 45000, img: "https://images.cdn1.buscalibre.com/fit-in/360x360/0e/eb/0eebbbd43e870b09fdacf443e16d25b3.jpg" },
    {titulo:"Psicologia de ventas", autor:"Brian Tracy", precio: 30000, img: "https://images.cdn3.buscalibre.com/fit-in/360x360/3b/5e/3b5ecc8e924d23bac8ce658a63b0fc16.jpg" },
    { titulo: "La Sombra del Viento", autor: "Carlos Ruiz Zafón", precio: 42000, img: "https://images.cdn2.buscalibre.com/fit-in/360x360/30/57/3057e792c1953b16740975d6fa56664f.jpg" },
    {titulo:"El sabueso de los Baskerville", autor:"Arthur Conan Doyle", precio: 31000, img: "https://libreriasiglo.com/222920/el-sabueso-de-los-baskerville.jpg" },
    {titulo:"Abitos Atomicos", autor:"James Clear", precio: 42000, img: "https://m.media-amazon.com/images/I/810e13hiUuL._UF1000,1000_QL80_.jpg" },
    {titulo:"En busca del tiempo perdido", autor:"Marcel Proust", precio: 55000, img: "https://imagessl2.casadellibro.com/a/l/t5/12/9788491045212.jpg" },
    {titulo:"Rebeca", autor:"Daphne du Maurier", precio: 32000, img: "https://imagessl0.casadellibro.com/a/l/s5/40/9788490624340.webp" },
    {titulo:"El Nombre de la rosa", autor:"Umberto Eco", precio: 46000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSC65LB8xzskAjPNeX55ieVJypqqGdfPkoiMw&s" },
    {titulo:"Liderazgo", autor:"John C. Maxwell", precio: 29000, img: "https://images.cdn1.buscalibre.com/fit-in/360x360/f4/53/f4532d8284436d4d178afff7914d4d1d.jpg" },
    {titulo:"Los secretos de la mente millonaria", autor:"T. Harv Eker", precio: 54000, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStqkQx3tmBWXVc2AF0VMpA5G1fDvGv7NMwOw&s" }
];

function mostrarToast(mensaje) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✅</span> <span>${mensaje}</span>`;
    
    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function añadirAlCarritoRecomendado(titulo, precio, autor, imagen) {
    let carrito = JSON.parse(localStorage.getItem('miCarrito')) || [];
    const existe = carrito.find(item => item.titulo === titulo);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({
            titulo: titulo,
            precio: precio,
            autor: autor,
            imagen: imagen,
            cantidad: 1
        });
    }

    localStorage.setItem('miCarrito', JSON.stringify(carrito));
    
    mostrarToast(`¡${titulo} añadido al carrito!`);

    renderizarCarrito();
}


function cargarSugerencias() {
    const contenedor = document.getElementById('contenedor-sugerencias');
    if(!contenedor) return;
    
    contenedor.innerHTML = "";
    const seleccionados = librosDisponibles.sort(() => 0.5 - Math.random()).slice(0, 4);

    seleccionados.forEach(libro => {
        const card = document.createElement('div');
        card.classList.add('card-sugerencia');
        card.innerHTML = `
            <img src="${libro.img}" alt="${libro.titulo}">
            <h4>${libro.titulo}</h4>
            <p class="precio">$${libro.precio.toLocaleString()}</p>
            <button class="btn-agregar" onclick="añadirAlCarritoRecomendado('${libro.titulo}', ${libro.precio}, '${libro.autor}', '${libro.img}')">
                Añadir
            </button>
        `;
        contenedor.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarCarrito();
    cargarSugerencias();
});
      

const formulario = document.getElementById('form-pedido');

if (formulario) {
    formulario.addEventListener('submit', function(e) {
        e.preventDefault(); 

        const pantalla = document.getElementById('pantalla-proceso');
        const loader = document.getElementById('loader');
        const check = document.getElementById('check-anim');
        const texto = document.getElementById('texto-proceso');
        const subtexto = document.getElementById('subtexto-proceso');

        pantalla.style.display = 'flex';

        setTimeout(() => {
            loader.classList.add('hidden-element');
            check.classList.remove('hidden-element');

            texto.innerText = "¡Pedido Confirmado!";
            texto.style.color = "#28a745";
            subtexto.innerHTML = "Tu pedido está siendo procesado y <br><strong>listo para enviar</strong>. 🚀";

            setTimeout(() => {
                localStorage.removeItem('miCarrito');
                window.location.href = "proyecto.html"; 
            }, 3000);

        }, 3000);
    });
}
