async function recuperarContrasena(correo) {
    await esperar(3000);
    return `Correo de recuperación enviado a ${correo}`;
}

async function iniciarRecuperacion(correo) {
    let mensaje = await recuperarContrasena(correo);
    console.log(mensaje);
}

iniciarRecuperacion("annette@example.com");