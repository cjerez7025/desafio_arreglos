// ===== FUNCIÓN DE RENDERIZADO DE PROPIEDADES =====
// Utiliza ciclos, interpolación de strings e innerHTML para generar los templates

function renderPropiedades(arreglo, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  let html = '';

  // Ciclo for...of para recorrer el arreglo de propiedades
  for (const propiedad of arreglo) {

    // Condicional para smoke
    let smokeHTML = '';
    if (propiedad.smoke === true) {
      smokeHTML = `<p class="small text-success mb-1">🚬 Permitido fumar</p>`;
    } else {
      smokeHTML = `<p class="small text-danger mb-1">🚭 No se permite fumar</p>`;
    }

    // Condicional para pets
    let petsHTML = '';
    if (propiedad.pets === true) {
      petsHTML = `<p class="small text-success mb-1">🐾 Mascotas permitidas</p>`;
    } else {
      petsHTML = `<p class="small text-danger mb-1">🚫 No se permiten mascotas</p>`;
    }

    // Template con interpolación de strings usando clases Bootstrap
    html += `
      <div class="col">
        <div class="card h-100 shadow-sm property-card">
          <div class="property-img">
            <img src="${propiedad.src}" class="card-img-top" alt="${propiedad.nombre}"
              onerror="this.src='https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80'">
          </div>
          <div class="card-body d-flex flex-column">
            <h5 class="card-title fw-bold">${propiedad.nombre}</h5>
            <p class="card-text text-muted small">${propiedad.descripcion}</p>
            <p class="small text-secondary mb-1">📍 ${propiedad.ubicacion}</p>
            <p class="small text-secondary mb-2">🛏 ${propiedad.habitaciones} Habitaciones &nbsp;|&nbsp; 🚿 ${propiedad.banos} Baños</p>
            <p class="fw-bold fs-5 mb-2">$ ${propiedad.costo.toLocaleString()}</p>
            <div class="mt-auto">
              ${smokeHTML}
              ${petsHTML}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  contenedor.innerHTML = html;
}