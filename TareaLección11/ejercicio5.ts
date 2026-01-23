async function actualizarUsuario() {
    await esperar(1500);
    return "Datos de usuario actualizados";
}

async function actualizarPedidos() {
    await esperar(1500);
    return "Pedidos actualizados";
}

async function ejecutarActualizaciones() {
    let resultados = await Promise.all([actualizarUsuario(), actualizarPedidos()]);
    console.log("Actualizaciones completadas:", resultados);
}

ejecutarActualizaciones();