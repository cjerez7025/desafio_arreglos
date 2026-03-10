# Desafío 4 - Inmobiliaria

Proyecto de renderización dinámica de propiedades inmobiliarias usando JavaScript, DOM y Bootstrap 5.

---

## Estructura de archivos

```
📁 proyecto/
├── index.html                  → Página principal
├── propiedades_venta.html      → Página de propiedades en venta
├── propiedades_alquiler.html   → Página de propiedades en alquiler
├── propiedades.js              → Arreglos de datos de propiedades
├── utils.js                    → Función de renderizado
└── estilos.css                 → Estilos personalizados (complementa Bootstrap)
```

---

## Requerimientos cubiertos

### ✅ 1. Páginas HTML creadas (1 punto)
- `index.html`: página principal del sitio.
- `propiedades_venta.html`: página con todas las propiedades en venta, conectada a `propiedades.js`.
- `propiedades_alquiler.html`: página con todas las propiedades en alquiler, conectada a `propiedades.js`.
- Cada página carga los scripts `propiedades.js` y `utils.js`.

---

### ✅ 2. Arreglos de propiedades (2 puntos)
Definidos en `propiedades.js`, siguiendo la estructura solicitada:

```js
const propiedades_venta = [
  {
    nombre: '',
    src: '',
    descripcion: '',
    ubicacion: '',
    habitaciones: 0,
    banos: 0,
    costo: 0,
    smoke: false,
    pets: true
  }
]
```

- `propiedades_venta`: contiene **5 objetos**.
- `propiedades_alquiler`: contiene **5 objetos**.
- Ambos superan el mínimo de 4 objetos requeridos.

---

### ✅ 3. Ciclos, interpolación e innerHTML (4 puntos)
En `utils.js`, la función `renderPropiedades()`:

- Usa un **ciclo `for...of`** para recorrer el arreglo recibido.
- Genera el HTML de cada propiedad usando **interpolación de strings** (template literals).
- Inserta el resultado en el contenedor correspondiente con **`innerHTML`**.

```js
for (const propiedad of arreglo) {
  html += `
    <div class="col">
      <div class="card h-100">
        <img src="${propiedad.src}" ...>
        <div class="card-body">
          <h5>${propiedad.nombre}</h5>
          ...
        </div>
      </div>
    </div>
  `;
}
contenedor.innerHTML = html;
```

---

### ✅ 4. Condicionales para `smoke` y `pets` (2 puntos)
Dentro del ciclo en `utils.js` se aplican condicionales `if/else` para cada propiedad:

- Si `smoke === true` → muestra 🚬 *"Permitido fumar"* en verde.
- Si `smoke === false` → muestra 🚭 *"No se permite fumar"* en rojo.
- Si `pets === true` → muestra 🐾 *"Mascotas permitidas"* en verde.
- Si `pets === false` → muestra 🚫 *"No se permiten mascotas"* en rojo.

---

### ✅ 5. Index muestra solo 3 propiedades de cada tipo con botón de enlace (1 punto)
En `index.html` se usa `.slice(0, 3)` para limitar la visualización:

```js
renderPropiedades(propiedades_venta.slice(0, 3), 'venta-container');
renderPropiedades(propiedades_alquiler.slice(0, 3), 'alquiler-container');
```

Cada sección incluye un botón que enlaza a su respectiva página completa:

```html
<a href="propiedades_venta.html" class="btn btn-success">
  Ver todas las propiedades en venta
</a>
```

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- [Bootstrap 5.3](https://getbootstrap.com/) — grid, navbar, cards, utilidades

---

## Cómo ejecutar

1. Descargar todos los archivos en una misma carpeta.
2. Abrir `index.html` en el navegador.
3. Navegar entre las secciones usando el menú de navegación.

> ⚠️ Las imágenes se cargan desde URLs externas (Unsplash), por lo que se requiere conexión a internet.