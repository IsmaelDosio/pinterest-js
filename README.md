# Mirador

Mirador es una galería de fotografías que hice como proyecto de aprendizaje. Quería practicar cómo construir una página con JavaScript y mostrar datos de una API. Al abrir la galería cargo las fotos del feed de Unsplash. Si escribo «montañas» en el buscador, la galería se actualiza con los resultados. También puedo marcar una foto con el corazón y volver a verla marcada después de recargar la página.

## El stack que elegí

- **HTML** para preparar la página inicial y el contenedor `#app`, donde monto la galería.
- **CSS** para definir el aspecto de la página y adaptar la galería al tamaño de la pantalla.
- **JavaScript** para crear los elementos de la página, escuchar eventos y pedir las fotos con `fetch`. Uso `localStorage` para recordar en ese navegador qué fotos marqué.
- **Vite** para ejecutar el proyecto en local y preparar la compilación. También le añadí una ruta local que se encarga de consultar Unsplash.

## Cómo organicé el proyecto

Empiezo en `index.html`, que carga `src/main.js`. En ese archivo monto la cabecera, la galería y el pie dentro de `#app`. También coordino las búsquedas y decido qué mensaje mostrar mientras llegan las fotos, cuando no hay resultados o cuando una petición falla.

Por ejemplo, cuando escribo «montañas» y pulso Enter, `main.js` lee el texto del formulario y hace una petición a `/api/fotos?q=monta%C3%B1as`. El servidor local recibe la petición y consulta Unsplash. Cuando llegan los datos, `main.js` se los pasa a la galería, que crea una tarjeta por cada foto.

## Cómo estructuré los componentes

Guardé los componentes en `src/componentes/`. Cada uno tiene un archivo JavaScript y su propio CSS. En `src/style.css` dejé los estilos generales de la página.

| Componente | Qué hace |
| --- | --- |
| `cabecera.js` | Crea la cabecera con el logo, el buscador y los botones. |
| `galeria.js` | Crea el espacio donde aparecen las fotos. Su función `mostrarFotos` recibe un array de fotos y crea una tarjeta para cada una. |
| `tarjeta.js` | Recibe los datos de una foto y crea su tarjeta con la imagen, los créditos, el enlace a Unsplash y el corazón. Guarda o elimina el identificador de la foto en `localStorage` al pulsar el corazón. |
| `pie.js` | Crea el pie con los enlaces y la información de contacto. |

La idea que seguí es que cada función `crear...` construye un elemento del DOM y lo devuelve. El DOM es la representación de la página que JavaScript puede modificar. Por ejemplo, `crearTarjeta(foto)` devuelve una tarjeta ya preparada y la galería la añade a la página.

## Cómo configuré la API de Unsplash

En `vite.config.js` creé la función `conectarUnsplash` para atender las peticiones a `/api/fotos`. Uso la misma función en desarrollo y en la vista previa. El navegador pide las fotos a esa ruta y Vite hace la consulta a Unsplash.

1. **Leo la clave al arrancar Vite.** Uso `loadEnv` para leer la configuración y guardo `UNSPLASH_ACCESS_KEY` en la variable `clave`. La configuro en `.env.local`, que Git ignora. Vite usa la clave para autorizar la consulta desde el servidor local, por lo que queda fuera del JavaScript que recibe el navegador. Si falta, la página muestra un mensaje indicando cómo configurarla.
2. **Elijo qué fotos pedir.** Leo el parámetro `q` de la petición y quito los espacios de los extremos. Empiezo con `/photos` para cargar el feed. Si hay texto, cambio la ruta a `/search/photos` con un `if` y envío ese texto en el parámetro `query`. En ambos casos pido hasta diez fotos.
3. **Preparo la respuesta.** Si pido el feed, Unsplash ya me devuelve un array. Si hago una búsqueda, saco el array de `datos.results`. Guardo las fotos en la variable `fotos` y las envío como JSON. Así, `main.js` pasa a la galería un array en los dos casos.

## Cómo arrancar el proyecto en local

Necesitas Node.js 20.19 o posterior de la rama 20, o Node.js 22.12 o posterior, y npm.

1. Ejecuta `npm ci` en la raíz del proyecto.
2. Registra una aplicación y copia su **Access Key**. [Unsplash Developers](https://unsplash.com/developers)
3. Crea un archivo `.env.local` junto a `package.json` y añade tu clave.

   ```dotenv
   UNSPLASH_ACCESS_KEY=tu_access_key
   ```

4. Ejecuta `npm run dev` y abre la dirección que aparece en la terminal. Si cambias la clave, reinicia Vite.

Para probar la compilación, ejecuto `npm run build` y luego `npm run preview`. Los dos servidores locales, el de desarrollo y el de vista previa, sirven `/api/fotos`. Si publico solo la carpeta `dist` en un alojamiento estático, tendré que servir esa ruta desde un servidor para que la galería pueda cargar las fotos.

## Cómo compruebo que funciona

- Abro la página, busco «montañas» con Enter o con la lupa y pulso el logo para volver al feed.
- Marco una foto con el corazón, recargo la página y busco la misma foto para comprobar que sigue marcada. Pulso el corazón otra vez para quitarlo.
- Compruebo que «Visitar» abre la foto en Unsplash y que los créditos enlazan al perfil del autor y a Unsplash.
- Pruebo una búsqueda con la red lenta, sin conexión y con un término sin resultados para revisar los mensajes de carga, error y resultados vacíos.
- Pulso «Iniciar sesión» y «Alertas» para ver sus mensajes de ejemplo.
- Reviso la galería a 1440, 768 y 393 px. Espero ver cinco, tres y una columna, respectivamente.

[Documentación de la API de Unsplash](https://unsplash.com/documentation) · [Guía de atribución](https://help.unsplash.com/en/articles/2511315-guideline-attribution)
