console.log("Running script...");

// Localizamos el desplegable de alumnos
const selectorAlumnes = document.querySelector("#alumne");

async function carregarAlumnes() {

    // Intentamos cargar los alumnos del profesor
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

        // Si es alumno, lo enviamos a su pantalla
        if (usuari.rol === "alumne") {
            window.location.href = "notes.html";
            return;
        }

        // Mostramos el nombre del profesor
        document.querySelector("#nomProfessor").innerText = usuari.nom;

        // Solicitamos los alumnos del profesor autenticado
        const resposta = await fetch("http://localhost:3000/api/notes/me/alumnes", {
            method: "GET",
            credentials: "include"
        });

        // Comprobamos si la peticion ha sido correcta
        if (!resposta.ok) {
            alert("Error al carregar els alumnes");
            return;
        }

        const alumnes = await resposta.json();

        // Recorremos los alumnos del profesor
        for (const alumne of alumnes) {

            // Creamos una opcion del desplegable
            const opcio = document.createElement("option");

            // Guardamos el identificador y mostramos el nombre
            opcio.value = alumne.id;

            // NUEVO: Guardamos tambien el curso del alumno
            opcio.dataset.curs = alumne.curs;

            opcio.innerText = alumne.nom;

            // Añadimos la opcion al desplegable
            selectorAlumnes.appendChild(opcio);
        }

    } catch (error) {

        // Capturamos posibles errores al cargar los alumnos
        console.error(error);
        alert("No s'han pogut carregar els alumnes");
    }
}

// Ejecutamos la funcion al cargar la pagina
carregarAlumnes();

// Localizamos la tabla de notas
const taulaNotes = document.querySelector("#taulaNotes");

// Escuchamos los cambios en el desplegable
selectorAlumnes.addEventListener("change", async () => {

    // Intentamos cargar las notas del alumno seleccionado
    try {

        // Obtenemos el identificador del alumno seleccionado
        const alumneId = selectorAlumnes.value;

        // Limpiamos la tabla
        taulaNotes.innerHTML = "";

        // Si no hay ningun alumno seleccionado, salimos
        if (alumneId === "") {
            return;
        }

        // Solicitamos las notas del alumno seleccionado
        const resposta = await fetch(`http://localhost:3000/api/notes/alumnes/${alumneId}`, {
            method: "GET",
            credentials: "include"
        });

        // Comprobamos si la peticion ha sido correcta
        if (!resposta.ok) {
            alert("Error al carregar les notes");
            return;
        }

        const notes = await resposta.json();

        // NUEVO: Obtenemos el curso del alumno seleccionado
        const curs = selectorAlumnes.selectedOptions[0].dataset.curs;

        // NUEVO: Solicitamos los modulos del profesor
        const respostaModuls = await fetch("http://localhost:3000/api/moduls", {
            method: "GET",
            credentials: "include"
        });

        if (!respostaModuls.ok) {
            alert("Error al carregar els moduls");
            return;
        }

        const moduls = await respostaModuls.json();

        // NUEVO: Filtramos los modulos por el curso del alumno
        const modulsAlumne = moduls.filter(m => m.curs === curs);

        // Recorremos las notas recibidas
        //for (const nota of notes) {

        // NUEVO: Recorremos todos los modulos correspondientes
        for (const modulActual of modulsAlumne) {

            // NUEVO: Buscamos si existe una nota para este modulo
            const nota = notes.find(n => n.modulId === modulActual.id);

            const fila = document.createElement("tr");
            const modul = document.createElement("td");
            const valor = document.createElement("td");
            const comentari = document.createElement("td");
            // Creamos la celda y el boton para guardar
            const accio = document.createElement("td");
            const botoGuardar = document.createElement("button");

            botoGuardar.innerText = "Guardar";
            // Creamos los campos editables
            const inputNota = document.createElement("input");
            const inputComentari = document.createElement("textarea");

            // Configuramos el campo de la nota
            inputNota.type = "number";
            inputNota.min = 0;
            inputNota.max = 10;
            inputNota.step = 0.1;

            // Texto informativo cuando no hay nota
            inputNota.placeholder = "Sense qualificar";

            // NUEVO: Mostramos el nombre del modulo
            modul.innerText = modulActual.nom;

            // NUEVO: Comprobamos si tiene nota asignada
            if (nota) {
                inputNota.value = nota.valor;
                inputComentari.value = nota.comentari;
            } else {
                inputNota.value = "";
                inputComentari.value = "";
            }

            // Introducimos los campos editables dentro de las celdas
            valor.appendChild(inputNota);
            comentari.appendChild(inputComentari);
            // Escuchamos el click del boton Guardar
            botoGuardar.addEventListener("click", async () => {

                // Intentamos guardar la nota y el comentario
                try {

                    // Comprobamos que la nota no este vacia y sea valida
                    if (inputNota.value === "" || !inputNota.checkValidity()) {
                        alert("Introdueix una nota vàlida entre 0 i 10");
                        return;
                    }

                    // Creamos el objeto que enviaremos al backend
                    const objecte = {
                        valor: Number(inputNota.value),
                        comentari: inputComentari.value
                    };

                    // Enviamos la nota y el comentario al backend
                    const resposta = await fetch(`http://localhost:3000/api/notes/alumnes/${alumneId}/moduls/${modulActual.id}`, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        credentials: "include",
                        body: JSON.stringify(objecte)
                    });

                    const resultat = await resposta.json();

                    // Comprobamos si se ha guardado correctamente
                    if (resposta.ok) {
                        alert("Nota guardada correctament");
                    } else {
                        alert(resultat.error);
                    }

                } catch (error) {

                    // Capturamos posibles errores al guardar la nota
                    console.error(error);
                    alert("No s'ha pogut guardar la nota");
                }
            });

            // Introducimos el boton dentro de su celda
            accio.appendChild(botoGuardar);

            fila.appendChild(modul);
            fila.appendChild(valor);
            fila.appendChild(comentari);
            fila.appendChild(accio);

            taulaNotes.appendChild(fila);
        }

    } catch (error) {

        // Capturamos posibles errores al cargar las notas
        console.error(error);
        alert("No s'han pogut carregar les notes");
    }
});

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