let libro2 = {
    titulo: "El Principito",
    autor: "Antoine de Saint-Exupéry",
    anio: 1943,
    descripcion: function() {
        return `${this.titulo} escrito por ${this.autor} en ${this.anio}`;
    }
};

console.log(libro2.descripcion());