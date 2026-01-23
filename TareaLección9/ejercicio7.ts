function invertirTupla<T, U>(tupla: [T, U]): [U, T] {
    return [tupla[1], tupla[0]];
}

console.log(invertirTupla([1, "Hola"])); 