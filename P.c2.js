 const button = document. querySelector("button");

         button.onclick = function () {
            let name = prompt("cual es tu nombre?");
            let pelicula = prompt("¿cual es tu pelicula favorita?")
            alert( "hola!" + name + ",encantado de conocerte! ya veo que tu pelicula favorita es," + pelicula, + "en mi caso mi pelicula favorita es seven, un clasico del cine")
        };