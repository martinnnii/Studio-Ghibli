const contenedor = document.getElementById("contenedor");

const url = "https://ghibliapi.vercel.app/films";

function verMas(titulo) {
  const busqueda = titulo.replaceAll(" ", "+");
  window.open(`https://www.google.com/search?q=${busqueda}+ghibli`, "_blank");
}

fetch(url)
  .then(res => res.json())
  .then(data => {

    contenedor.innerHTML = "";

    data.forEach(pelicula => {

      let claseScore = "baja";

      if (pelicula.rt_score >= 75) {
        claseScore = "alta";
      } else if (pelicula.rt_score >= 50) {
        claseScore = "media";
      }

      contenedor.innerHTML += `
        <div class="col-md-4">

          <div class="card h-100 shadow">

            <img src="${pelicula.image}" alt="${pelicula.title}">

            <div class="card-body d-flex flex-column">

              <h5 class="card-title">${pelicula.title}</h5>

              <p class="card-text">
                ${pelicula.description.substring(0, 120)}...
              </p>

              <p>
                <strong>Director:</strong> ${pelicula.director}<br>
                <strong>Año:</strong> ${pelicula.release_date}<br>
                <strong>Puntuación:</strong> 
                <span class="score ${claseScore}">
                  ${pelicula.rt_score}
                </span>
              </p>

              <button 
                class="btn btn-dark mt-auto"
                onclick="verMas('${pelicula.title}')"
              >
                Más info
              </button>

            </div>

          </div>

        </div>
      `;
    });

  })
  .catch(error => {
    contenedor.innerHTML = "<p class='text-center'>Error al cargar datos</p>";
    console.error(error);
  });