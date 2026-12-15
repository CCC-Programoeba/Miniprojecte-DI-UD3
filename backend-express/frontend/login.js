console.log("Running script...");

const formulari = document.querySelector("#formulariLogin");

formulari.addEventListener("submit", async (event) => {

    event.preventDefault();
    // Intentamos realizar el login
    try {

        const email = document.querySelector("#email").value;
        const contrasenya = document.querySelector("#contrasenya").value;

        const objecte = {
            email: email,
            password: contrasenya
        };

        const resposta = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(objecte)
        });

        const resultat = await resposta.json();

        console.log(resultat);

        if (resposta.ok) {          // Comprobamos si la respuesta HTTP ha sido correcta

            // El backend ya ha generado la cookie con el token JWT
            // auth.controller.js se encarga de ello

            // Redirigimos al usuario a la pagina que nos indica el backend
            // auth.service.js decide si es alumno (notes.html)
            // o profesor (avaluacio.html)
            window.location.href = resultat.redireccio;

        } else {
            alert(resultat.error);          // Si el login falla, mostramos el mensaje de error del backend
        }
    } catch (error) {

        // Capturamos posibles errores de conexion con el servidor
        console.error(error);
        alert("No s'ha pogut connectar amb el servidor");
    }
});


// auth.controller.js es quien decide si es alumne o profe, leer el readme.md POR DIOS!!!!

//GUARDAR UHA COOKIE CON EL TOKEN




//auth.service.js  mirar para ser coherentes con la nomenclatur