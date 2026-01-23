async function procesarPago(monto) {
    await esperar(3000);
    if (monto > 1000) {
        throw new Error("Error: monto demasiado alto");
    }
    return `Pago de $${monto} procesado con éxito`;
}

(async () => {
    try {
        let resultado = await procesarPago(800);
        console.log(resultado);
    } catch (error) {
        console.log(error.message);
    }
})();