import './style.css'
import { crearCabecera } from './componentes/cabecera.js'
import { crearGaleria, mostrarFotos } from './componentes/galeria.js'
import { crearPie } from './componentes/pie.js'

const app = document.querySelector('#app')
const cabecera = crearCabecera()
const galeria = crearGaleria()
app.append(cabecera, galeria, crearPie())

const formulario = cabecera.querySelector('.buscador')
const campoBusqueda = formulario.querySelector('input')
const estado = galeria.querySelector('.estado')
let ultimaPeticion = 0

async function cargarFotos(busqueda = '') {
  // Si empieza otra petición, solo esa nueva petición puede actualizar la galería.
  ultimaPeticion += 1
  const numeroPeticion = ultimaPeticion
  estado.textContent = 'Cargando fotografías…'
  mostrarFotos(galeria, [])

  try {
    const url = busqueda ? `/api/fotos?q=${encodeURIComponent(busqueda)}` : '/api/fotos'
    const respuesta = await fetch(url)
    if (numeroPeticion !== ultimaPeticion) return

    if (respuesta.status === 503) {
      estado.textContent = 'Configura la Access Key de Unsplash en .env.local y reinicia Vite.'
      return
    }

    if (!respuesta.ok) throw new Error('Error de consulta')

    const fotos = await respuesta.json()
    if (numeroPeticion !== ultimaPeticion) return

    mostrarFotos(galeria, fotos)
    estado.textContent = ''
    if (fotos.length === 0) {
      estado.textContent = busqueda ? 'No se encontraron fotografías para esa búsqueda.' : 'El feed editorial está vacío.'
    }
  } catch {
    if (numeroPeticion === ultimaPeticion) {
      estado.textContent = 'No se pudieron cargar las fotografías. Revisa la configuración o inténtalo de nuevo.'
    }
  }
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const busqueda = campoBusqueda.value.trim()
  if (!busqueda) return

  campoBusqueda.value = ''
  cargarFotos(busqueda)
})

cabecera.querySelector('.logo').addEventListener('click', (evento) => {
  evento.preventDefault()
  campoBusqueda.value = ''
  cargarFotos()
})

cargarFotos()
