async function actualizarInventario(cantidad) {
    await esperar(1500);
    if (cantidad > 0) {
        return "Inventario actualizado";
    } else {
        throw new Error("Error: inventario insuficiente");
    }
}

(async () => {
    try {
        let resultado = await actualizarInventario(5);
        console.log(resultado);
        await actualizarInventario(0); 
    } catch (error) {
        console.log(error.message);
    }
})();