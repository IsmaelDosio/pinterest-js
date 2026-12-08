import './galeria.css'

import { crearTarjeta } from './tarjeta.js'

export function crearGaleria() {
  const galeria = document.createElement('main')
  galeria.className = 'galeria'
  galeria.id = 'inicio'
  galeria.innerHTML = `
    <h1 class="solo-lectura">Galería de inspiración</h1>
    <p class="estado" role="status"></p>
    <div class="cuadricula"></div>
  `

  return galeria
}

export function mostrarFotos(galeria, fotos) {
  const cuadricula = galeria.querySelector('.cuadricula')
  cuadricula.replaceChildren()
  for (const foto of fotos) {
    cuadricula.append(crearTarjeta(foto))
  }
}
