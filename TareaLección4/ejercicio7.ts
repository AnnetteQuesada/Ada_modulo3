function procesarObjeto<T extends Record<string, any>>(obj: T): T {
    for (let propiedad in obj) {
        let valor = obj[propiedad];

        if (typeof valor === "string") {
            obj[propiedad] = (valor as string).toLowerCase();
        } else if (typeof valor === "number") {
            obj[propiedad] = (valor as number) ** 2;
        } else if (typeof valor === "boolean") {
            obj[propiedad] = !(valor as boolean);
        }
    }
    return obj;
}

let ejemplo = {
    nombre: "Juan",
    edad: 5,
    activo: true
};

console.log("Objeto procesado:", procesarObjeto(ejemplo));