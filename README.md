# 🌴 Viaje a Rep. Dominicana ’27

Web con los sitios, excursiones y recomendaciones del viaje.

## Archivos

| Archivo      | Qué es                                                       |
|--------------|--------------------------------------------------------------|
| `sitios.js`  | **Todo el contenido**: textos, sitios, fotos, galería. Se edita aquí. |
| `index.html` | Estructura de la página (no hace falta tocarlo)              |
| `style.css`  | Colores y diseño                                             |
| `app.js`     | Lo que hace funcionar filtros, mapa, galería y favoritos     |

## Añadir un sitio

Abre `sitios.js`, copia un bloque `{ ... }` de `SITIOS`, pégalo debajo y cambia los datos:

```js
{
  id: "playa-rincon",            // sin espacios ni tildes
  nombre: "Playa Rincón",
  categoria: "naturaleza",       // naturaleza | excursiones | gastronomia
  zona: "Las Galeras, Samaná",
  foto: FOTOS + "rincon.jpg",    // la foto va en la carpeta fotos/ (o pon un enlace "https://...")
  descripcion: "…",
  precio: "Gratis",
  duracion: "Medio día",
  nivel: "Fácil",                // opcional
  consejo: "…",                  // opcional, sale en un recuadro verde
  masInfo: "…",                  // opcional, desplegable
  enlace: "https://…",           // opcional
  coords: [19.30, -69.21],       // opcional: Google Maps → clic derecho en el sitio → copiar coordenadas
},
```

## Publicar gratis en GitHub Pages

1. Crea una cuenta en <https://github.com> (si no tienes).
2. Pulsa **New repository**, ponle nombre (p. ej. `viaje-rd-2027`), márcalo como **Public** y créalo.
3. En el repositorio: **Add file → Upload files** y arrastra los archivos de esta carpeta. Pulsa **Commit changes**.
4. Ve a **Settings → Pages** → en *Branch* elige `main` y carpeta `/ (root)` → **Save**.
5. En 1-2 minutos la web estará en `https://TU-USUARIO.github.io/viaje-rd-2027/`.

Para actualizarla después, vuelve a subir `sitios.js` (Add file → Upload files) y se actualiza sola.
