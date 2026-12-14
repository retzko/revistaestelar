const categorias = {

    personajes: [
        "gojo", "levi",
        "luffy", "naruto",
        "goku", "sailor",
        "zoro", "sasuke",
        "light", "l"
    ],

    animes: [
        "narutoAnime", "onepiece",
        "jujutsu", "demonslayer",
        "attack", "deathnote"
    ],

    villanos: [
        "sukuna", "madara",
        "johan", "lightVillano",
        "toga", "curious",
        "pain", "hanzo"
    ]

};

function obtenerVotos() {

    let datos = localStorage.getItem("votosAnime");

    if (datos) {
        return JSON.parse(datos);
    }

    return {};
}


function obtenerVotaciones() {

    let datos = localStorage.getItem("categoriasVotadas");

    if (datos) {
        return JSON.parse(datos);
    }

    return [];
}


function guardarVotos(votos) {

    localStorage.setItem(
        "votosAnime",
        JSON.stringify(votos)
    );

}


function votar(personaje) {

    let votos = obtenerVotos();
    let votaciones = obtenerVotaciones();


    let categoria = Object.keys(categorias).find(cat =>
        categorias[cat].includes(personaje)
    );

    if (!categoria) return;


    if (votaciones.includes(personaje)) {

        alert("Ya has votado por esta opción.");
        return;

    }


    votos[personaje] = (votos[personaje] || 0) + 1;

    guardarVotos(votos);

    votaciones.push(personaje);

    localStorage.setItem(
        "categoriasVotadas",
        JSON.stringify(votaciones)
    );

    mostrarResultados();

    alert("¡Tu voto ha sido registrado!");

}


function mostrarResultados() {

    let votos = obtenerVotos();
    let votaciones = obtenerVotaciones();

    for (let categoria in categorias) {

        categorias[categoria].forEach(personaje => {

            let resultado = document.getElementById(
                "resultado-" + personaje
            );

            if (resultado) {

                resultado.textContent =
                    (votos[personaje] || 0) + " votos";

            }

        });

    }


    document.querySelectorAll(".tarjeta").forEach(tarjeta => {

        let boton = tarjeta.querySelector("button");

        let funcion = boton.getAttribute("onclick");

        let personaje = funcion.match(/'([^']+)'/)[1];

        if (votaciones.includes(personaje)) {

            boton.disabled = true;
            boton.textContent = "Voto registrado";

        }

    });

}


function reiniciarVotos() {

    let confirmar = confirm(
        "¿Seguro que quieres borrar todos los votos?"
    );

    if (confirmar) {

        localStorage.removeItem("votosAnime");
        localStorage.removeItem("categoriasVotadas");

        location.reload();

    }

}


document.addEventListener(
    "DOMContentLoaded",
    mostrarResultados
);