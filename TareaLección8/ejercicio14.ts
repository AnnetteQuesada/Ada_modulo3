type Servicio = { nombreServicio: string; precio: number; descripcion: string };

class Taller {
    private nombre: string;
    private direccion: string;
    private servicios: Servicio[] = [];
    private calificaciones: number[] = [];

    constructor(nombre: string, direccion: string) {
        this.nombre = nombre;
        this.direccion = direccion;
    }

    agregarServicio(servicio: Servicio): void {
        if (servicio.precio < 0) {
            console.log("Error: El precio no puede ser negativo.");
            return;
        }
        this.servicios.push(servicio);
        console.log(`Servicio ${servicio.nombreServicio} agregado.`);
    }

    eliminarServicio(nombreServicio: string): void {
        this.servicios = this.servicios.filter(s => s.nombreServicio !== nombreServicio);
        console.log(`Servicio ${nombreServicio} eliminado.`);
    }

    listarServicios(): void {
        console.log("Servicios disponibles:", this.servicios);
    }

    agregarCalificacion(calificacion: number): void {
        if (calificacion < 1 || calificacion > 5) {
            console.log("Error: La calificación debe estar entre 1 y 5.");
            return;
        }
        this.calificaciones.push(calificacion);
        console.log("Calificación agregada:", calificacion);
    }

    promedioCalificaciones(): void {
        if (this.calificaciones.length === 0) {
            console.log("No hay calificaciones registradas.");
            return;
        }
        let promedio = this.calificaciones.reduce((a, b) => a + b, 0) / this.calificaciones.length;
        console.log("Promedio de calificaciones:", promedio.toFixed(2));
    }
}

let taller = new Taller("Taller Central", "Curridabat");
taller.agregarServicio({ nombreServicio: "Cambio de aceite", precio: 30, descripcion: "Aceite sintético" });
taller.agregarCalificacion(5);
taller.agregarCalificacion(0); // error
taller.promedioCalificaciones();