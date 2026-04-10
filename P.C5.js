let precioDolares = parseFloat(prompt("Ingrese el precio en dólares:"));
let tasaCambio = parseFloat(prompt("Ingrese la tasa de cambio:"));

let precioLocal = precioDolares * tasaCambio;

alert("El precio es: " + precioLocal);