function registrarUsuario(nombre) {
    return new Promise((resolve, reject) => {
        console.log("Registrando usuario...");
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve(`Usuario ${nombre} registrado`);
            } else {
                reject("Error al registrar usuario");
            }
        }, 2000);
    });
}

function enviarBienvenida(nombre) {
    return new Promise((resolve, reject) => {
        console.log("Enviando email de bienvenida...");
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve(`Bienvenida enviada a ${nombre}`);
            } else {
                reject("Error al enviar bienvenida");
            }
        }, 1000);
    });
}

registrarUsuario("John")
    .then(msg => {
        console.log(msg);
        return enviarBienvenida("John");
    })
    .then(msg => {
        console.log(msg);
        console.log("Proceso completado: Usuario registrado y bienvenida enviada.");
    })
    .catch(err => console.log("Error en el flujo:", err));