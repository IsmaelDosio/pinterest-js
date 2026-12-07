import './style.css'

const fotos = [
  { imagen: 1018, avatar: 47, autor: 'Clara Martín', descripcion: 'Valle rodeado de montañas' },
  { imagen: 1060, avatar: 12, autor: 'Mateo Ruiz', descripcion: 'Una persona prepara café de filtro con una tetera' },
  { imagen: 1036, avatar: 44, autor: 'Lucía Torres', descripcion: 'Montañas nevadas' },
  { imagen: 1011, avatar: 11, autor: 'Daniel Vega', descripcion: 'Una persona en una canoa' },
  { imagen: 1043, avatar: 45, autor: 'Inés Vidal', descripcion: 'Paredes rocosas entre árboles junto a un río' },
  { imagen: 1080, avatar: 33, autor: 'Álvaro Gil', descripcion: 'Fresas frescas' },
  { imagen: 1040, avatar: 25, autor: 'Nora León', descripcion: 'Castillo sobre una colina arbolada' },
  { imagen: 1067, avatar: 60, autor: 'Bruno Soler', descripcion: 'Vista aérea de una ciudad al atardecer' },
]

function crearCabecera() {
  const cabecera = document.createElement('header')
  cabecera.className = 'cabecera'
  cabecera.innerHTML = `
    <div class="cabecera-contenido">
      <a class="logo" href="#inicio">
        <span class="marca" aria-hidden="true">M</span> Mirador
      </a>
      <label class="buscador">
        <span class="lupa" aria-hidden="true"></span>
        <input type="search" placeholder="Buscar imágenes" aria-label="Buscar imágenes" disabled>
      </label>
      <div class="controles">
        <button class="alertas" type="button" disabled>Alertas</button>
        <button class="login" type="button" disabled>Iniciar sesión</button>
      </div>
    </div>
  `
  return cabecera
}

function crearTarjeta(foto) {
  const tarjeta = document.createElement('article')
  tarjeta.className = 'tarjeta'
  tarjeta.innerHTML = `
    <div class="tarjeta-imagen">
      <img class="foto" width="640" height="480" loading="lazy">
      <span class="corazon" aria-hidden="true">♡</span>
    </div>
    <div class="autor">
      <img class="avatar" alt="" width="32" height="32" loading="lazy">
      <p></p>
    </div>
  `

  const imagen = tarjeta.querySelector('.foto')
  imagen.src = `./ejemplos/photo-${foto.imagen}.jpg`
  imagen.alt = foto.descripcion
  tarjeta.querySelector('.avatar').src = `./ejemplos/avatar-${foto.avatar}.jpg`
  tarjeta.querySelector('.autor p').textContent = foto.autor

  return tarjeta
}

function crearGaleria() {
  const galeria = document.createElement('main')
  galeria.className = 'galeria'
  galeria.id = 'inicio'
  galeria.innerHTML = `
    <h1>Galería de inspiración</h1>
    <div class="cuadricula"></div>
  `

  const cuadricula = galeria.querySelector('.cuadricula')
  for (const foto of fotos) {
    cuadricula.append(crearTarjeta(foto))
  }

  return galeria
}

function crearPie() {
  const pie = document.createElement('footer')
  pie.className = 'pie'
  pie.innerHTML = `
    <div class="pie-contenido">
      <strong>Mirador</strong>
      <p>Imágenes de ejemplo con nombres de autores ficticios.</p>
      <div>
        <h2>Redes sociales</h2>
        <p>Instagram · Pinterest</p>
      </div>
      <div>
        <h2>Contacto</h2>
        <p>Pendiente de definir</p>
      </div>
    </div>
  `
  return pie
}

const app = document.querySelector('#app')
app.append(crearCabecera(), crearGaleria(), crearPie())
