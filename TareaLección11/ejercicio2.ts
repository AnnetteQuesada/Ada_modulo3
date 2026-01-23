async function leerDatos() {
    await esperar(2000);
    if (Math.random() > 0.5) {
        return "Datos obtenidos con éxito";
    } else {
        throw new Error("Error al leer datos");
    }
}

(async () => {
    try {
        let resultado = await leerDatos();
        console.log(resultado);
    } catch (error) {
        console.log(error.message);
    }
})();