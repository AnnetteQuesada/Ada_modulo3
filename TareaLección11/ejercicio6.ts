async function autenticar(usuario) {
    await esperar(2000);
    if (!usuario) {
        throw new Error("Usuario inválido");
    }
    return "Autenticación exitosa";
}

async function iniciarSesion(usuario) {
    try {
        let resultado = await autenticar(usuario);
        console.log(resultado);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

iniciarSesion("Julio");
iniciarSesion(null);