let persona = {
    nombre: "Annette",
    edad: 22,
    ciudad: "Curridabat"
};

for (let propiedad in persona) {
    console.log(`${propiedad}: ${persona[propiedad as keyof typeof persona]}`);
}