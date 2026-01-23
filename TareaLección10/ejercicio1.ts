function prepararPedido(plato, tiempo, callback) {
    console.log(`Iniciando preparación de ${plato}...`);
    setTimeout(() => {
        console.log(`${plato} está listo.`);
        callback();
    }, tiempo);
}

function gestionarPedidos() {
    prepararPedido("Pizza", 3000, () => {
        prepararPedido("Hamburguesa", 2000, () => {
            prepararPedido("Ensalada", 1000, () => {
                console.log("¡Todos los pedidos han sido completados!");
            });
        });
    });
}

gestionarPedidos();