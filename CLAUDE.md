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
- `lab/` (prácticas del libro) y `practica/` (generador de ejercicios) son páginas independientes.
- Libros: catálogo `BOOKS` en `assets/app.js` (el más nuevo, el primero). De él salen la franja «Mis libros» de la
  portada, el aviso en los temas (`temas:`) y la página `libros/` (generada). Cada libro tiene además su página propia
  (copia de `libro-termoquimica/`) y su portada en `img/` (480 px de ancho, .webp).
