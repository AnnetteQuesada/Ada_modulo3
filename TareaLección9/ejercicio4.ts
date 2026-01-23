type Amigo = { nombre: string; enLinea: boolean };
let amigos: Amigo[] = [
    { nombre: "Luis", enLinea: false },
    { nombre: "John", enLinea: false }
];

setInterval(() => {
    amigos.forEach(amigo => {
        if (amigo.enLinea) {
            console.log(`Notificación: ${amigo.nombre} está en línea.`);
        }
    });
}, 5000);

// Simulación de cambio de estado
setTimeout(() => amigos[1].enLinea = true, 7000);