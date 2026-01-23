function tarea(nombre) {
    return new Promise((resolve, reject) => {
        let tiempo = Math.floor(Math.random() * 4000) + 1000;
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve(`${nombre} completada en ${tiempo}ms`);
            } else {
                reject(`Error en ${nombre}`);
            }
        }, tiempo);
    });
}

Promise.race([
    tarea("Tarea 1"),
    tarea("Tarea 2"),
    tarea("Tarea 3")
])
.then(resultado => console.log("Ganadora:", resultado))
.catch(error => console.log("Error:", error));