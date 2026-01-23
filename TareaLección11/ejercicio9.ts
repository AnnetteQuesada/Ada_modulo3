async function tarea1() {
    await esperar(2000);
    if (Math.random() > 0.3) {
        return "Tarea 1 completada";
    } else {
        throw new Error("Tarea 1 falló");
    }
}

async function tarea2() {
    await esperar(1000);
    return "Tarea 2 ejecutada después de tarea 1";
}

(async () => {
    try {
        let resultado1 = await tarea1();
        console.log(resultado1);
        let resultado2 = await tarea2();
        console.log(resultado2);
    } catch (error) {
        console.log(error.message);
    }
})();