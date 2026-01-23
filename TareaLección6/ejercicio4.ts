class Flor {
    describir(): void {
        console.log("Soy una flor genérica.");
    }
}

class Rosa extends Flor {
    describir(): void {
        console.log("Soy una rosa, símbolo de amor.");
    }
}

class Girasol extends Flor {
    describir(): void {
        console.log("Soy un girasol, siempre mirando al sol.");
    }
}

let flores: Flor[] = [new Rosa(), new Girasol()];
flores.forEach(flor => flor.describir());