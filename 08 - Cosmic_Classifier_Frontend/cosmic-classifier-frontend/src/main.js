const galeria = document.getElementById("galeria");

fetch("http://localhost:3000/api/ListaCuerposCelestes")
  .then(res => res.json())
  .then(data => {
    data.forEach(objeto => {
      const card = document.createElement("div");
      card.classList.add("tarjeta");

      card.innerHTML = `
        <img src="http://localhost:3000${objeto.imagen}" class="icono">
        <h2>${objeto.clase}</h2>
        <p>${objeto.descripcion}</p>
      `;

      galeria.appendChild(card);
    });
  });