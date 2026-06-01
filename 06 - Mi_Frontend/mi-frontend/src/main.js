import './style.css';

const galeria = document.getElementById('galeria');

// Hacemos fetch a la URL de Nuestra API de Nuestra propia API en el puerto 3000 //
fetch('http://localhost:3000/api/personajes')
.then(respuesta => respuesta.json())
.then(datos => {
    
  document.querySelector('h1').textContent = "Personajes cargados desde mi API";

  //Iteramos sobre los datos que creamos//
  datos.forEach(personaje => {
    galeria.innerHTML += `
      <div class="tarjeta">
        <h2 style="color: #3330c8;">${personaje.Nombre}</h2>
        <img src="${personaje.Imagen}" alt="${personaje.Nombre}" />
        <p>${personaje.Poder}</p>
        <p style="color: #5dd871;">Mejor amigo: ${personaje.Amigo}</p>
      </div>
    `;
  });
})

.catch(error => {
  galeria.innerHTML = '<p>Error al cargar los personajes.</p>';
});