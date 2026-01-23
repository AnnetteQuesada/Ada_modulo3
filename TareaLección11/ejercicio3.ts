function consulta(nombre, tiempo) {
    return new Promise(resolve => {
        setTimeout(() => resolve(`${nombre} lista`), tiempo);
    });
}

async function ejecutarConsultas() {
    try {
        let resultados = await Promise.all([
            consulta("Usuarios", 1000),
            consulta("Productos", 2000),
            consulta("Ventas", 3000)
        ]);
        console.log("Resultados:", resultados);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

ejecutarConsultas();