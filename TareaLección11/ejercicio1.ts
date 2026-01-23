function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function simulacionServidor() {
    let tiempo = Math.floor(Math.random() * 2000) + 1000; 
    return "Servidor listo";
}

(async () => {
    console.log("Petición enviada...");
    let respuesta = await simulacionServidor();
    console.log(respuesta);
})();