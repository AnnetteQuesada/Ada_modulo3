type Deportista = {
    nombre: string;
    deporte: string;
    energia: number;
};

let deportista: Deportista = {
    nombre: "Carlos",
    deporte: "Fútbol",
    energia: 100
};

function entrenar(d: Deportista, horas: number): void {
    d.energia -= horas * 5;
    console.log("Estado del deportista:", d);
}

entrenar(deportista, 3);