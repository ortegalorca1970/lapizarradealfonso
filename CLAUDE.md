# La Pizarra de Alfonso (lapizarradealfonso.com, GitHub Pages)

- `index.html`: cabecera, pie y `<head>` comunes (plantilla de todas las páginas de curso y tema).
- `assets/app.js`: catálogo (`L` listas de YouTube, `COURSES` cursos y temas, `MATS` PDF) y la aplicación.
- `assets/app.css`: estilos.
- Cada tema tiene `s:` (slug fijo de su dirección, p. ej. `tema-3-termoquimica`) y `d:` (introducción breve).
  No cambies un `s:` existente: rompería la dirección que Google ya conoce. Los temas nuevos necesitan `s:` y `d:`.
- Las carpetas `2-eso/`, `3-eso/`, `4-eso/`, `1-bach/`, `quimica-2-bach/`, `fisica-2-bach/`, `404.html`,
  `sitemap.xml` y `robots.txt` son GENERADAS: tras cambiar `index.html` o el catálogo de `assets/app.js`, ejecuta
  `node tools/generar-paginas.mjs` y súbelas junto con el cambio.
- Si cambias `assets/app.css` o `assets/app.js`, sube el número `?v=` en `index.html` y regenera.
- Contacto: `textos/contacto.html` (formulario, envía con Web3Forms) y `textos/privacidad.html` son el contenido de `/contacto/` y
  `/privacidad/` (generadas). `assets/contacto.js` pone el botón flotante de correo y envía el formulario; las páginas nuevas que no
  salgan de `index.html` deben cargarlo antes de `</body>`. Las simulaciones no lo llevan, para no tapar sus controles.
- `lab/` (prácticas del libro) y `practica/` (generador de ejercicios) son páginas independientes.
- Libros: catálogo `BOOKS` en `assets/app.js` (el más nuevo, el primero). De él salen la franja «Mis libros» de la
  portada, el aviso en los temas (`temas:`) y la página `libros/` (generada). Cada libro tiene además su página propia
  (copia de `libro-termoquimica/`) y su portada en `img/` (480 px de ancho, .webp).
- `tools/aviso-pdf.py` añade al final de los PDF un recuadro con enlace a la página del libro del tema (en la web, NUNCA a
  Amazon con código de afiliado: Amazon lo prohíbe dentro de documentos). Los PDF con membrete de un instituto solo
  enlazan al tema, sin publicidad. Ejecútalo tras subir PDF nuevos y después regenera las páginas.
- SEO: los títulos, descripciones, datos estructurados y la imagen para compartir (`img/compartir.png`) de cursos y temas los
  escribe `tools/generar-paginas.mjs`. También rellena en `index.html` el bloque `<!--seo:…-->` y el `<main>`: no los edites a mano.
  En `assets/app.js` todas las pestañas con contenido se escriben en la página y las inactivas se ocultan con `hidden`
  (así Google ve los enlaces a los PDF); no vuelvas a dibujar solo la activa.
- `tools/titulos-pdf.py` pone el título del catálogo a los PDF que no lo tienen.
- Texto propio de un tema (explicación, fórmulas, problema resuelto, preguntas): `textos/<curso>/<slug>.html`. El generador lo mete
  en la página y `assets/app.js` lo recoloca bajo las pestañas. Nunca con problemas de selectividad resueltos.
- Los textos de `textos/1-bach/` y `textos/4-eso/` siguen el mismo modelo que los de Química de 2.º: explicación, tabla de fórmulas,
  problemas inventados resueltos, errores, preguntas y enlaces a PDF. g = 9,8 m/s²; ΔU = Q + W; R = 0,082 (gases) o 8,314 (energías).
- Enlaces internos: `tools/enlaces.mjs` dice qué práctica (`lab/`), simulación, ejercicio (`practica/#curso-tema`) y tema se relacionan.
  El generador escribe con ello el recuadro «Sigue con este tema» y los bloques `<!--enlaces:…-->` de `lab/`, `simulaciones/` y `practica/`:
  no edites esos bloques a mano. Si añades una práctica, simulación o ejercicio, apúntalo ahí y regenera.
