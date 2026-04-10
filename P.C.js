//1. crear un arreglo con nombres 
let nombres = [
    "yo solo se que no se nada",
    "Pienso, luego existo.",
    "Lo que no me mata, me hace más fuerte.",
    "La felicidad depende de nosotros mismos.",
    "La ciencia es conocimiento organizado, la sabiduría es vida organizada." 
];


// 2. crear la fundacion
function generarNombre() {

   // 3. generar un numero aleatorio 
   let indice = Math.floor(Math.random() * nombres.length);

   // 4. Obtener el nombre del arreglo 
   let nombre = nombres[indice];

   // 5. Mostrar el nombre en la pagina 
   document.getElementById("nombreGenerado").innerText = nombre;
}