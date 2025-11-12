// ==== Página principal ====
function mostrarModalBienvenida() {
  let nombre = prompt("Ingrese su nombre:");
  let apellido = prompt("Ingrese su apellido:");
  
  const modal = document.getElementById("modalBienvenida");
  const mensajeModal = document.getElementById("mensajeModalBienvenida");
  
  if (nombre && apellido) {
    mensajeModal.textContent = "¡Hola " + nombre + " " + apellido + "! Bienvenido/a a nuestro sitio web. Esperamos que disfrutes explorando nuestras secciones. 😊";
    document.getElementById("saludoUsuario").textContent = "¡Hola " + nombre + " " + apellido + "!";
  } else {
    mensajeModal.textContent = "¡Bienvenido a nuestro sitio web! Esperamos que disfrutes explorando nuestras secciones.";
  }
  
  modal.style.display = "block";
}

function cerrarModal() {
  const modal = document.getElementById("modalBienvenida");
  modal.style.display = "none";
}

// Cerrar el modal si hace clic fuera del contenido
window.onclick = function(event) {
  const modal = document.getElementById("modalBienvenida");
  if (event.target === modal) {
    modal.style.display = "none";
  }
}

function bienvenidaPrincipal() {
  alert("¡Bienvenido al sitio web!");
  let nombre = prompt("Ingrese su nombre:");
  let apellido = prompt("Ingrese su apellido:");
  if (nombre && apellido) {
    document.getElementById("saludoUsuario").textContent =
      "¡Hola " + nombre + " " + apellido + "! Bienvenido/a 😊";
  }
}

// ==== Página 2 ====
function bienvenidaEdad() {
  alert("Bienvenido a la galería animada");
  let edad = prompt("¿Cuál es tu edad?");
  if (edad > 20) {
    document.getElementById("mensajeEdad").textContent = "Tienes más de 20 años. ¡Qué experiencia!";
  } else {
    document.getElementById("mensajeEdad").textContent = "Eres menor de 20 años. ¡Qué juventud!";
  }
}

// Cambiar imagen al pasar el mouse
const imagenes = [
  "imagenes/akihabara.jpg",
  "imagenes/asakusa.jpg",
  "imagenes/itsukushima.jpg",
  "imagenes/kioto.jpg",
  "imagenes/montekii.jpg"
];

function cambiarImg(img) {
  img.dataset.original = img.src;
  // Seleccionar una imagen aleatoria
  const imagenAleatoria = imagenes[Math.floor(Math.random() * imagenes.length)];
  img.src = imagenAleatoria;
}
function restaurarImg(img) {
  img.src = img.dataset.original;
}

// ==== Página 3 ====
function sumar() {
  let a = parseFloat(prompt("Ingrese el primer número:"));
  let b = parseFloat(prompt("Ingrese el segundo número:"));
  alert("El resultado de la suma es: " + (a + b));
}

function dividir() {
  let a = parseFloat(prompt("Ingrese el primer número:"));
  let b = parseFloat(prompt("Ingrese el segundo número:"));
  if (b === 0) {
    alert("Error: No se puede dividir entre 0");
  } else {
    alert("El resultado de la división es: " + (a / b));
  }
}

function promedio() {
  let a = parseFloat(prompt("Ingrese el primer número:"));
  let b = parseFloat(prompt("Ingrese el segundo número:"));
  alert("El promedio es: " + ((a + b) / 2));
}
