class Negocio {
    protected operar(): void {
        console.log("El negocio está operando.");
    }
}

class Consultoria extends Negocio {
    protected operar(): void {
        console.log("La consultoría opera ofreciendo asesorías especializadas.");
    }
}

let consultoria = new Consultoria();
(consultoria as any).operar(); 