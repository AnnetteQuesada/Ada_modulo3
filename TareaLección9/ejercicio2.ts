type Pedido = { cliente: string; cantidad: number; tipo: string };
let pedidos: Pedido[] = [];

function agregarPedido(pedido: Pedido): void {
    pedidos.push(pedido);
}

function enviarPedido(pedido: Pedido): void {
    setTimeout(() => {
        console.log(`Pedido enviado a ${pedido.cliente}: ${pedido.cantidad} ${pedido.tipo}`);
        pedidos = pedidos.filter(p => p !== pedido);
    }, 5000);
}

function mostrarPedidos(): void {
    console.log("Pedidos pendientes:", pedidos);
}

// Ejemplo
let pedido1 = { cliente: "Ana", cantidad: 12, tipo: "Rosas" };
agregarPedido(pedido1);
mostrarPedidos();
enviarPedido(pedido1);