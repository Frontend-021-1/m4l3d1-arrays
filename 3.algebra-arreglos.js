// Concatenacion
const frutas = ['Manzana', 'Pera', 'Uva'];
const verduras = ['Lechuga', 'Zanahoria'];

// usando metodo concat()
const listaDeCompras = frutas.concat(verduras);
console.log(listaDeCompras);

// Unión (juntar pero sin los repetidos)
const amigosGrupoA = ['Ana', 'Juan', 'Carla'];
const amigosGrupoB = ['Juan', 'Daniel', 'Ana', 'Elena'];

const todosLosAmigos = [...new Set([...amigosGrupoA, ...amigosGrupoB])];

console.log(todosLosAmigos);

// Intersección (Elementos comunes de 2 arrays)
const recetaPizza = ['Harina', 'Agua', 'Sal', 'Tomate', 'Queso'];
const recetaPasta = ['Pasta', 'Agua', 'Sal', 'Tomate', 'Ajo'];

const ingredientesEnComun = recetaPizza.filter((ingrediente) => {
  return recetaPasta.includes(ingrediente);
});

console.log(ingredientesEnComun);

// Diferencia (Elementos que están en uno de los arrays pero no en el otro)
const tareasTotales = [
  'Estudiar JS',
  'Hacer ejercicio',
  'Leer un libro',
  'Llamar a la mamá',
];

const tareasCompletadas = ['Hacer ejercicio', 'Llamar a la mamá'];

const tareasPendientes = tareasTotales.filter((tarea) => {
  return !tareasCompletadas.includes(tarea);
});

console.log(tareasPendientes);
