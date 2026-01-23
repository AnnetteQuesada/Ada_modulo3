function sumarTodos(...numeros: number[]): number {
    return numeros.reduce((acc, num) => acc + num, 0);
}

console.log("Suma total:", sumarTodos(1, 2, 3, 4, 5));