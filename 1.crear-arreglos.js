// 1. crea un arreglo llamado frutas con al menos 5 de tus frutas favoritas
const frutas = ['frambuesa', 'aránado', 'mango', 'chirimoya', 'papaya'];
//   indice         0            1         2         3            4
//  .length         1            2         3         4            5

// 2. crea un arreglo vacío llamado numerosPares
const numerosPares = [];

// 3. Imprimir en consola:
/* 
  a. arreglo de frutas
  b. fruta favorita (asumiendo que la fruta favorita está en la primera posición)
  c. el último elemento de tu arreglo frutas
  d. la longitud (cantidad de elementos) del arreglo frutas usando la propiedad .length
*/

console.log(frutas);
console.log(frutas[0]);
console.log(frutas[4]);
console.log(frutas.length);

// acceder a 'mango'
console.log(frutas[2]);

// acceder al último elemento con propiedad .length
console.log(frutas[frutas.length - 1]);

// =====================
// Iterando un array
// =====================
console.log('---------- ITERANDO ARRAYS ------------');
const displayFrutas = document.getElementById('frutas');

for (let i = 0; i < frutas.length; i++) {
  console.log(frutas[i]);
  const elemento = `
  <div class="card col">
    <div class="card-body">
      <h5 class="card-title">${frutas[i]}</h5>
    </div>
  </div>
  `;
  displayFrutas.innerHTML += elemento;
}
