class Avion {
    private _modelo: string;
    private _capacidad!: number;
    private _velocidad!: number;

    constructor(modelo: string, capacidad: number, velocidad: number) {
        this._modelo = modelo;
        this.capacidad = capacidad;
        this.velocidad = velocidad;
    }

    get modelo(): string {
        return this._modelo;
    }

    get capacidad(): number {
        return this._capacidad;
    }

    set capacidad(value: number) {
        if (value >= 0) {
            this._capacidad = value;
        } else {
            console.log("Error: La capacidad no puede ser negativa.");
        }
    }

    get velocidad(): number {
        return this._velocidad;
    }

    set velocidad(value: number) {
        if (value >= 0) {
            this._velocidad = value;
        } else {
            console.log("Error: La velocidad no puede ser negativa.");
        }
    }
}

let avion = new Avion("Boeing 747", 400, 900);
console.log(avion.modelo, avion.capacidad, avion.velocidad);