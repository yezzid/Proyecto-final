document.addEventListener('DOMContentLoaded', () => {
    function mostrarNotificacion(titulo, mensaje) {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const toast = document.createElement('div');
        toast.className = 'toast-card';
        toast.innerHTML = `
            <div class="toast-icon">✨</div>
            <div class="toast-content">
                <h4>${titulo}</h4>
                <p>${mensaje}</p>
            </div>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 500);
        }, 3500);
    }

    const tabLogin = document.getElementById('tab-login');
    const tabRegistro = document.getElementById('tab-registro');
    const divLogin = document.getElementById('contenedor-login');
    const divRegistro = document.getElementById('contenedor-registro');

    tabRegistro.addEventListener('click', () => {
        divLogin.style.display = 'none';
        divRegistro.style.display = 'block';
        tabLogin.classList.remove('active');
        tabRegistro.classList.add('active');
    });

    tabLogin.addEventListener('click', () => {
        divRegistro.style.display = 'none';
        divLogin.style.display = 'block';
        tabRegistro.classList.remove('active');
        tabLogin.classList.add('active');

        const cuenta = JSON.parse(localStorage.getItem('usuarioRegistrado'));
        if (cuenta) {
            document.getElementById('email-login').value = cuenta.email;
            document.getElementById('pass-login').value = cuenta.pass;
        }
    });

    document.getElementById('form-registro').addEventListener('submit', (e) => {
        e.preventDefault();
        const datos = {
            email: document.getElementById('reg-email').value,
            pass: document.getElementById('reg-pass').value
        };
        localStorage.setItem('usuarioRegistrado', JSON.stringify(datos));
        
        mostrarNotificacion("¡Cuenta creada!", "Ya puedes iniciar sesión con tus datos.");
        
        setTimeout(() => tabLogin.click(), 1000);
    });

    document.getElementById('form-login').addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email-login').value;
        localStorage.setItem('autenticado', 'true');
        localStorage.setItem('usuarioLogueado', email.split('@')[0]);
        window.location.href = "proyecto.html"; 
    });
});




