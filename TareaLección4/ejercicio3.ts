function identidad<T>(valor: T): T {
    return valor;
}

console.log(identidad<string>("Hola mundo"));
console.log(identidad<number>(123));
console.log(identidad<boolean>(true));