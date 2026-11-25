// Base de datos temporal de tus poemas (luego puedes agregar cuantos quieras)
const poemasData = {
  poema1: {
    titulo: "Título del Poema 1",
    texto: `Aquí escribes la primera estrofa...
    y el verso que sigue abajo.
    Cada salto de línea se respetará solito.`
  },
  poema2: {
    titulo: "Título del Poema 2",
    texto: `Este es el segundo poema,
    con otro verso especial
    escrito solo para ella.`
  },
  poema3: {
    titulo: "Título del Poema 3",
    texto: `Tercer poema guardado
    en este pequeño espacio
    de la app.`
  }
};

function abrirPoema(id) {
  const menuVista = document.getElementById('menu-vista');
  const lectorVista = document.getElementById('lector-vista');
  const cajaTexto = document.getElementById('caja-texto-poema');

  // Carga el contenido del poema seleccionado
  const poema = poemasData[id];
  cajaTexto.innerHTML = `
    <h2>${poema.titulo}</h2>
    <p>${poema.texto}</p>
  `;

  // Cambia de vista con animación
  menuVista.classList.remove('activa');
  lectorVista.classList.add('activa');
}

function volverMenu() {
  const menuVista = document.getElementById('menu-vista');
  const lectorVista = document.getElementById('lector-vista');

  lectorVista.classList.remove('activa');
  menuVista.classList.add('activa');
}