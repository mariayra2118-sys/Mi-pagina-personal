
import './style.css';

// Obtener los elementos del formulario
const formulario = document.getElementById("friendForm") as HTMLFormElement;

const nombre = document.getElementById("nombre") as HTMLInputElement;

const apellido = document.getElementById("apellido") as HTMLInputElement;

const email = document.getElementById("email") as HTMLInputElement;

const listaAmigos = document.getElementById("listaAmigos") as HTMLUListElement;

// Escuchar cuando se envía el formulario
formulario.addEventListener("submit", function(event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // Obtener los datos ingresados
    const nombreAmigo = nombre.value.trim();
    const apellidoAmigo = apellido.value.trim();
    const emailAmigo = email.value.trim();

    // Validar que los campos no estén vacíos
    if (nombreAmigo === "" || apellidoAmigo === "" || emailAmigo === "") {
        alert("Todos los campos son obligatorios");
        return;
    }

    // Validar el correo electrónico
    const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionEmail.test(emailAmigo)) {
        alert("Ingrese un correo electrónico válido");
        return;
    }

    // Crear un nuevo elemento de lista
    const nuevoAmigo = document.createElement("li");

    // Agregar la información del amigo
    nuevoAmigo.textContent = nombreAmigo + " " + apellidoAmigo + " - " + emailAmigo;

    // Mostrar el amigo en la página
    listaAmigos.appendChild(nuevoAmigo);

    // Limpiar los campos
    formulario.reset();

    alert("Amigo registrado correctamente");

});
