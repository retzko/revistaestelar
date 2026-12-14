function mostrarVotos()
{

    document.getElementById("votos-sarah").textContent =
        localStorage.getItem("sarah") + " votos";

    document.getElementById("votos-teyana").textContent =
        localStorage.getItem("teyana") + " votos";

    document.getElementById("votos-connor").textContent =
        localStorage.getItem("connor") + " votos";

    document.getElementById("votos-hudson").textContent =
        localStorage.getItem("hudson") + " votos";

}

function votar(celebridad)
{
    let categoria;

    if (celebridad === "sarah" || celebridad === "teyana")
    {
        categoria = "voto-femenino";
    }

    else
    {
        categoria = "voto-masculino"
    }
    if (localStorage.getItem(categoria) === "si")
    {
        alert("Ya has votado en esta categoria");
    }
    else
    {
        let cantidad =
        Number(localStorage.getItem(celebridad));
        cantidad=cantidad+1;

        localStorage.setItem(celebridad,cantidad);
        localStorage.setItem(categoria,"si");
        alert("¡Voto registrado!");
        mostrarVotos();
    }
}

if (localStorage.getItem("sarah") === null)
{
    localStorage.setItem("sarah", 0);
}

if (localStorage.getItem("teyana") === null)
{
    localStorage.setItem("teyana", 0);
}

if (localStorage.getItem("connor") === null)
{
    localStorage.setItem("connor", 0);
}

if (localStorage.getItem("hudson") === null)
{
    localStorage.setItem("hudson", 0);
}

mostrarVotos();
