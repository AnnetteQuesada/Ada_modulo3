async function descargarArchivo(nombre) {
    await esperar(2000);
    if (!nombre) {
        throw new Error("Error en la descarga");
    }
    return `Archivo ${nombre} descargado`;
}

async function iniciarDescarga(nombre) {
    try {
        let resultado = await descargarArchivo(nombre);
        console.log(resultado);
    } catch (error) {
        console.log(error.message);
    }
}

iniciarDescarga("documento.pdf");
iniciarDescarga(null); 