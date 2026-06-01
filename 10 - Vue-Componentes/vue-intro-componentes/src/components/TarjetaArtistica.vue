<script setup>

</script>

<template>
  <div class="tarjeta">
    <img src="https://picsum.photos/400/200?random=1" alt="Arte">
    <h2>Proyecto Creativo</h2>
    <p>Diseño modular creado con Vue.js</p>
    <button>Ver detalles</button>
  </div>

</template>

<style scoped>
.tarjeta {
  width: 400px;
  border: 1px solid #ccc;
  background-color: rgb(147, 134, 131);
  color: #f09737;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
  padding: 16px;
  max-width: 300px;
  font-family: "Helvetica", sans-serif;
}

.tarjeta:hover {
  box-shadow: 0 4px 10px rgba(0,0,0,0.2);
  transform: translateY(-5px);
  img{width: 100%; border-radius: 8px; margin-bottom: 15px;}
  h2{color: #432322; font-size: 1.5em; margin: 0 0 10px 0;}
  p{color: #754d06;}
}

button{
  background-color: #e8cc69;
  color: #4a4007;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 15px;
}

img {
  width: 100%;
  height: auto;
}

</style>