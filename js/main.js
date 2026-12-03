var ITSON_ID = "268900";
var URL_API = "https://portfolio-api-three-black.vercel.app/api/v1";

var panel = document.getElementById("panel");

AOS.init();

function crearTarjeta(proyecto) {
  var tarjeta = document.createElement("div");
  tarjeta.className = "proyecto";
  tarjeta.setAttribute("data-aos", "fade-up");

  var titulo = document.createElement("h3");
  titulo.textContent = proyecto.title;

  var descripcion = document.createElement("p");
  descripcion.textContent = proyecto.description;

  var tecnologias = document.createElement("p");
  tecnologias.textContent = (proyecto.technologies || []).join(", ");

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(descripcion);
  tarjeta.appendChild(tecnologias);

  if (proyecto.repository) {
    var enlace = document.createElement("a");
    enlace.href = proyecto.repository;
    enlace.target = "_blank";
    enlace.textContent = "Ver repositorio";
    tarjeta.appendChild(enlace);
  }

  return tarjeta;
}

async function cargarProyectos() {
  try {
    var respuesta = await fetch(URL_API + "/publicProjects/" + ITSON_ID);

    if (respuesta.ok == false) {
      panel.innerHTML = "<p>No se pudieron cargar los proyectos</p>";
      return;
    }

    var proyectos = await respuesta.json();
    panel.innerHTML = "";

    for (var i = 0; i < proyectos.length; i++) {
      panel.appendChild(crearTarjeta(proyectos[i]));
    }
  } catch (error) {
    panel.innerHTML = "<p>No se pudo conectar con el servidor</p>";
  }
}

cargarProyectos();