import './pie.css'

export function crearPie() {
  const pie = document.createElement('footer')
  pie.className = 'pie'
  pie.innerHTML = `
    <div class="pie-contenido">
      <strong>Mirador</strong>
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
