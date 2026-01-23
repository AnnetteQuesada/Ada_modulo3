function consultaAPI(nombre, tiempo, falla = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!falla) {
                resolve(`${nombre} consultada correctamente`);
            } else {
                reject(`No se pudo completar la operación: ${nombre}`);
            }
        }, tiempo);
    });
}

Promise.all([
    consultaAPI("Usuarios", 2000),
    consultaAPI("Productos", 3000),
    consultaAPI("Ventas", 4000)
])
.then(resultados => console.log("Resultados:", resultados))
.catch(error => console.log("Error:", error));