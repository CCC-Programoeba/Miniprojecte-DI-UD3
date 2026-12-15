console.log("Running script...");

// Localizamos la tabla de notes.html
const taulaNotes = document.querySelector("#taulaNotes");

async function carregarNotes() {

    // Intentamos cargar los datos y las notas del alumno
    try {

        // Comprobamos si existe un usuario autenticado
        const respostaUsuari = await fetch("http://localhost:3000/api/auth/me", {
            method: "GET",
            credentials: "include"
        });

        // Si no hay una sesion valida, volvemos al login
        if (!respostaUsuari.ok) {
            window.location.href = "login.html";
            return;
        }

        // Obtenemos los datos del usuario
        const usuari = await respostaUsuari.json();

        // Si es profesor, lo enviamos a su pantalla
        if (usuari.rol === "professor") {
            window.location.href = "avaluacio.html";
            return;
        }

        // Mostramos el nombre del alumno
        document.querySelector("#nomAlumne").innerText = usuari.nom;

        // Solicitamos las notas del usuario autenticado
        const resposta = await fetch("http://localhost:3000/api/notes/me", {
            method: "GET",
            credentials: "include"
        });

        // Comprobamos si la peticion ha sido correcta
        if (!resposta.ok) {
            alert("Error al carregar les notes");
            return;
        }

        // Convertimos la respuesta a JSON
        const notes = await resposta.json();
        // Solicitamos todos los modulos del alumno
        const respostaModuls = await fetch("http://localhost:3000/api/moduls", {
            method: "GET",
            credentials: "include"
        });

        // Comprobamos si la peticion ha sido correcta
        if (!respostaModuls.ok) {
            alert("Error al carregar els moduls");
            return;
        }

        // Convertimos los modulos recibidos a JSON
        const moduls = await respostaModuls.json();

        console.log(moduls);

        // Limpiamos la tabla
        taulaNotes.innerHTML = "";

        // Recorremos las notas recibidas
        //for (const nota of notes) {

        // Recorremos TODOS LOS MODULOS matriculados
        for (const modulActual of moduls) {

            // Buscamos la nota cuyo identificador de modulo coincide
            const nota = notes.find(n => n.modulId === modulActual.id);
            // Creamos una fila y sus tres celdas
            const fila = document.createElement("tr");
            const modul = document.createElement("td");
            const valor = document.createElement("td");
            const comentari = document.createElement("td");

            // Rellenamos las celdas
            modul.innerText = modulActual.nom;

            // Comprobamos si existe una nota para este modulo
            if (nota) {
                valor.innerText = nota.valor;
                comentari.innerText = nota.comentari;
            } else {
                valor.innerText = "Sense qualificar";
                comentari.innerText = "";
            }

            // Añadimos las celdas a la fila
            fila.appendChild(modul);
            fila.appendChild(valor);
            fila.appendChild(comentari);

            // Añadimos la fila a la tabla
            taulaNotes.appendChild(fila);
        }

    } catch (error) {

        // Capturamos posibles errores de conexion
        console.error(error);
        alert("No s'han pogut carregar les dades");
    }
}

// Ejecutamos la funcion al cargar la pagina
carregarNotes();

// Localizamos el boton de cerrar sesion
const tancarSessio = document.querySelector("#tancarSessio");

// Escuchamos el evento click del boton
tancarSessio.addEventListener("click", async () => {

    // Intentamos cerrar la sesion
    try {

        // Solicitamos al backend que cierre la sesion
        const resposta = await fetch("http://localhost:3000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        // Si la respuesta es correcta, volvemos al login
        if (resposta.ok) {
            window.location.href = "login.html";
        } else {
            alert("Error al tancar la sessió");
        }

    } catch (error) {

        // Capturamos posibles errores de conexion
        console.error(error);
        alert("No s'ha pogut connectar amb el servidor");
    }
});