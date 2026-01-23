class Vacacion {
    private _destino: string;
    private _duracion!: number;
    private _presupuesto!: number;

    constructor(destino: string, duracion: number, presupuesto: number) {
        this._destino = destino;
        this.duracion = duracion;
        this.presupuesto = presupuesto;
    }

    get destino(): string {
        return this._destino;
    }

    get duracion(): number {
        return this._duracion;
    }

    set duracion(value: number) {
        if (value >= 1) {
            this._duracion = value;
        } else {
            console.log("Error: La duración debe ser al menos 1 día.");
        }
    }

    get presupuesto(): number {
        return this._presupuesto;
    }

    set presupuesto(value: number) {
        if (value > 0) {
            this._presupuesto = value;
        } else {
            console.log("Error: El presupuesto debe ser mayor que 0.");
        }
    }
}

let vacacion = new Vacacion("París", 7, 2000);
console.log(vacacion.destino, vacacion.duracion, vacacion.presupuesto);