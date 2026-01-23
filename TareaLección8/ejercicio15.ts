abstract class InstrumentoMusical {
    tocar(): void;
    tocar(acompanamiento?: string): void {
        if (acompanamiento) {
            console.log(`Tocando instrumento con ${acompanamiento}.`);
        } else {
            console.log("Tocando instrumento solo.");
        }
    }
}

class Guitarra extends InstrumentoMusical {
    tocar(acompanamiento?: string): void {
        console.log("🎸 Tocando guitarra " + (acompanamiento ? `con ${acompanamiento}` : "solo"));
    }
}

class Piano extends InstrumentoMusical {
    tocar(acompanamiento?: string): void {
        console.log("🎹 Tocando piano " + (acompanamiento ? `con ${acompanamiento}` : "solo"));
    }
}

let instrumentos: InstrumentoMusical[] = [new Guitarra(), new Piano()];
instrumentos.forEach(i => i.tocar("acompañamiento"));