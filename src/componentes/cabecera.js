import './cabecera.css'

export function crearCabecera() {
  const cabecera = document.createElement('header')
  cabecera.className = 'cabecera'
  cabecera.innerHTML = `
    <div class="cabecera-contenido">
      <a class="logo" href="#inicio">
        <span class="marca" aria-hidden="true">M</span>
      </a>
      <form class="buscador" role="search">
        <button class="buscar" type="submit" aria-label="Buscar">
          <span class="lupa" aria-hidden="true"></span>
        </button>
        <input type="search" name="busqueda" placeholder="Buscar" aria-label="Buscar imágenes" required>
      </form>
      <div class="controles">
        <button class="alertas" type="button">Alertas</button>
        <button class="login" type="button">Iniciar sesión</button>
      </div>
    </div>
    <p class="mensaje-demo" role="status"></p>
  `

  const mensaje = cabecera.querySelector('.mensaje-demo')
  cabecera.querySelector('.alertas').addEventListener('click', () => {
    mensaje.textContent = 'Alertas de ejemplo. Aquí aparecerían tus novedades.'
  })
  cabecera.querySelector('.login').addEventListener('click', () => {
    mensaje.textContent = 'Inicio de sesión de ejemplo. No necesitas una cuenta.'
  })

  return cabecera
}
