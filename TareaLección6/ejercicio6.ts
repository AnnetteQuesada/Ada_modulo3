interface Bebida {
    preparar(): void;
}

class Cafe implements Bebida {
    preparar(): void {
        console.log("Preparando café: moler granos, hervir agua, servir.");
    }
}

class Te implements Bebida {
    preparar(): void {
        console.log("Preparando té: calentar agua, infusionar hojas, servir.");
    }
}

let bebidas: Bebida[] = [new Cafe(), new Te()];
bebidas.forEach(b => b.preparar());