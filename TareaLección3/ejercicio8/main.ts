import createMultiplier from "./higherOrderFunctions";

const multiplicarPor2 = createMultiplier(2);
console.log("Resultado:", multiplicarPor2(10));