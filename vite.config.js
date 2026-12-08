import { defineConfig, loadEnv } from 'vite'

export default defineConfig((configuracion) => {
  const carpetaProyecto = process.cwd()
  const variables = loadEnv(configuracion.mode, carpetaProyecto, 'UNSPLASH_')
  const clave = (variables.UNSPLASH_ACCESS_KEY || '').trim()

  function conectarUnsplash(servidor) {
    servidor.middlewares.use('/api/fotos', async (peticion, respuesta) => {
      respuesta.setHeader('Content-Type', 'application/json; charset=utf-8')
      respuesta.setHeader('Cache-Control', 'no-store')

      if (peticion.method !== 'GET') {
        respuesta.statusCode = 405
        respuesta.setHeader('Allow', 'GET')
        respuesta.end(JSON.stringify({ error: 'Método no permitido.' }))
        return
      }

      if (!clave) {
        respuesta.statusCode = 503
        respuesta.end(JSON.stringify({ error: 'Configura UNSPLASH_ACCESS_KEY en .env.local y reinicia Vite.' }))
        return
      }

      const urlLocal = new URL(peticion.url, 'http://localhost')
      const textoBusqueda = urlLocal.searchParams.get('q')
      let busqueda = ''
      if (textoBusqueda !== null) {
        busqueda = textoBusqueda.trim()
      }

      let ruta = '/photos'
      if (busqueda) {
        ruta = '/search/photos'
      }

      const urlUnsplash = new URL(ruta, 'https://api.unsplash.com')
      urlUnsplash.searchParams.set('per_page', '10')
      if (busqueda) {
        urlUnsplash.searchParams.set('query', busqueda)
      }

      try {
        const consulta = await fetch(urlUnsplash, {
          headers: {
            Authorization: `Client-ID ${clave}`,
            'Accept-Version': 'v1',
          },
          signal: AbortSignal.timeout(10000),
        })

        if (!consulta.ok) {
          respuesta.statusCode = 502
          respuesta.end(JSON.stringify({ error: 'Unsplash no pudo completar la consulta. Revisa la clave o vuelve a intentarlo.' }))
          return
        }

        const datos = await consulta.json()
        let fotos = datos
        if (busqueda) {
          fotos = datos.results
        }

        const fotosEnJson = JSON.stringify(fotos)
        respuesta.end(fotosEnJson)
      } catch {
        respuesta.statusCode = 502
        respuesta.end(JSON.stringify({ error: 'No se pudo conectar con Unsplash. Vuelve a intentarlo.' }))
      }
    })
  }

  return {
    plugins: [{
      name: 'unsplash-local',
      configureServer: conectarUnsplash,
      configurePreviewServer: conectarUnsplash,
    }],
  }
})
