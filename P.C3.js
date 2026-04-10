const button = document.querySelector("button");

button.onclick = function () {

  let dato = prompt("Ingresa un número:");
  let numero = parseInt(dato, 10);

  if (isNaN(numero)) {
    alert("❌ Esto no es un número");
  } else {
    alert("✅ Número válido: " + numero);
  }
};
