
<template>
  <div class="tarjeta">
    <img :src="imagen" :alt="Arte">

    <h2>{{ titulo }}</h2>
    <p>{{ descripcion }}</p>
    
    <button>Ver más</button>
  </div>
</template>

<script setup>

//Declaraciòn de los Props
defineProps([ 'titulo', 'descripcion', 'imagen'
    // nombre: String,
    // descripcion: String,
    // imagen: String
]);

</script>

<style scoped>

.tarjeta {
  background-color: white;
  border: 1px solid #cabcbc;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  text-align: center;
  max-width: 300px;
  width: 200px;
  transition: transform 0.2s;
}

.tarjeta:hover {
  transform: translateY(-5px);
}

img{
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 4px;
  margin-bottom: 15px;
}

h2 {
  font-size: 1.5em;
  margin-bottom: 10px;
  color:rgb(122, 169, 169)
}

p{
  font-size: 1em;
  color: #46486a;
  margin-bottom: 15px;
}

button {
  background-color: #3d6a96;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: bold;
  margin-top: 15px;
}

</style>
