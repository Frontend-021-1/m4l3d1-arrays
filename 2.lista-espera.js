const listaEspera = ['Carlos', 'María', 'Pedro', 'Sofía'];

// Nuevo cliente 'Juan' llega y se pone al final de la lista
listaEspera.push('Juan');

// Primer cliente es llamado a la mesa, eliminar del inicio
listaEspera.shift();

// Eliminar a sofia usando splice
listaEspera.splice(2, 1);

// Llega Elena, cliente VIP, agregar al inicio de la lista
listaEspera.unshift('Elena');

const displayListaEspera = document.getElementById('listaEspera');
for (let i = 0; i < listaEspera.length; i++) {
  const elemento = `
    <li class="list-group-item">
      ${listaEspera[i]}
    </li>
  `;

  displayListaEspera.innerHTML += elemento;
}
