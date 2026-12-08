import './tarjeta.css'

function enlazarUnsplash(direccion) {
  const url = new URL(direccion)
  url.searchParams.set('utm_source', 'mirador')
  url.searchParams.set('utm_medium', 'referral')
  return url.href
}

export function crearTarjeta(foto) {
  const tarjeta = document.createElement('article')
  tarjeta.className = 'tarjeta'
  tarjeta.innerHTML = `
    <div class="tarjeta-imagen">
      <img class="foto" loading="lazy">
      <button class="corazon" type="button" aria-label="Guardar en favoritos" aria-pressed="false">♡</button>
      <a class="visitar" target="_blank" rel="noopener noreferrer">Visitar</a>
    </div>
    <div class="autor">
      <img class="avatar" alt="" width="32" height="32" loading="lazy">
      <p><a class="nombre-autor"></a></p>
      <p class="credito">En <a class="unsplash">Unsplash</a></p>
      <p class="estado-favorito" role="status"></p>
    </div>
  `

  const imagen = tarjeta.querySelector('.foto')
  imagen.src = foto.urls.regular
  imagen.alt = foto.alt_description || foto.description || `Fotografía de ${foto.user.name}`
  tarjeta.querySelector('.avatar').src = foto.user.profile_image.medium

  const autor = tarjeta.querySelector('.nombre-autor')
  autor.textContent = foto.user.name
  autor.href = enlazarUnsplash(foto.user.links.html)
  tarjeta.querySelector('.unsplash').href = enlazarUnsplash('https://unsplash.com/')
  tarjeta.querySelector('.visitar').href = enlazarUnsplash(foto.links.html)

  const corazon = tarjeta.querySelector('.corazon')
  const estadoFavorito = tarjeta.querySelector('.estado-favorito')
  const clave = `mirador-favorito-${foto.id}`

  function mostrarFavorito(guardada) {
    corazon.setAttribute('aria-pressed', guardada)
    corazon.textContent = guardada ? '♥' : '♡'
  }

  try {
    mostrarFavorito(localStorage.getItem(clave) !== null)
  } catch {
    corazon.disabled = true
    estadoFavorito.textContent = 'El almacenamiento local no está disponible.'
  }

  corazon.addEventListener('click', () => {
    try {
      const guardada = localStorage.getItem(clave) !== null
      if (guardada) {
        localStorage.removeItem(clave)
      } else {
        localStorage.setItem(clave, foto.id)
      }
      mostrarFavorito(!guardada)
      estadoFavorito.textContent = ''
    } catch {
      estadoFavorito.textContent = 'No se pudo actualizar el favorito.'
    }
  })

  return tarjeta
}
