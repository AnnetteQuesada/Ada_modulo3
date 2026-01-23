function enviarCorreo(destinatario) {
    return new Promise((resolve, reject) => {
        console.log(`Preparando envío de correo a ${destinatario}...`);
        setTimeout(() => {
            if (Math.random() > 0.5) {
                resolve(`Correo enviado a ${destinatario}`);
            } else {
                reject(`Error: No se pudo enviar el correo a ${destinatario}`);
            }
        }, 2000);
    });
}

enviarCorreo("john@example.com")
    .then(msg => console.log(msg))
    .catch(err => console.log(err))
    .finally(() => console.log("Operación finalizada"));

enviarCorreo("carlos@example.com")
    .then(msg => console.log(msg))
    .catch(err => console.log(err))
    .finally(() => console.log("Operación finalizada"));