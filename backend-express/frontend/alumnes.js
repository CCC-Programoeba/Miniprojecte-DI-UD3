console.log("Running script...");

const button1 = document.querySelector("#cridarAPIAlumnes");
const divAlumnes = document.querySelector("#llistaAlumnes");

button1.addEventListener("click", async () => {
    divAlumnes.innerHTML="";
    console.log("button clicked!");
    
    const resposta = await fetch("http://localhost:3000/alumnes", {
        method: "GET"
    });
    
    console.log("Hem rebut la informació");
    
    const jsonAlumnes = await resposta.json();
    
    divAlumnes.innerHTML = "";
    const llistaOrdenada = document.createElement('ol');

    for (const alumne of jsonAlumnes) {
        const itemAlumne = document.createElement('li');
        itemAlumne.innerText = `${alumne.nom} - ${alumne.curs}`; 
        llistaOrdenada.appendChild(itemAlumne);
    }
    
    divAlumnes.appendChild(llistaOrdenada);
    console.log(llistaOrdenada)
});

 // # ACORDARSE DE AÑADIR EL # O NO ESCUCHARA LA PETICION
/**RECIBIR DELA API con sync await en json la lista de alumnos
 * 
 * creal erl ol
 * dentro cada alumno sera un li
 * 
 * querySelectro para apuntar a referencias
 * addEventListener - cuando alguien haga clik, que haga algo
 * fetch para hacer peticiones
 * createElement
 * appendChild
 * 
 * 
 * localstorage.getitem()   //para borrar la cookie que queramos y por tanto cerrar la sesion
 * 
 * va con ghub
 * 
 * para PROFESORES que sea un <select><option> para crear un dropdown, no una lista de alumnos
 * 
 * proteger la API de alumnos
 * 
 * 
 */