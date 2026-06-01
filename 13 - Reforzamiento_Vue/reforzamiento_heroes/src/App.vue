<template>
  <main class="pantalla-principal">
    <h1>El Gremio de Aventureros de Dungeons and Dragons</h1>
    
    <div class="contenedor-gremio">
      <Santiago />
      <Giovanni />
      <Capibella />
    </div>
  </main>
</template>
 
 
<script setup>
// Importamos nuestras piezas de Lego
import Santiago from './components/Santiago.vue';
import Giovanni from './components/Giovanni.vue';
import Capibella from './components/Capibella.vue';

</script>
 
 
<style scoped>

h1{
  font-size: 2.5em;
  color: #ffd747ac;
  text-shadow: 2px 2px 5px #e44a32;
  font-family: 'Georgia', serif;
  line-height: 1.2;
}

.pantalla-principal {
  min-height: 100vh;
  background-color: #221111;
  color: white;
  font-family: sans-serif;
  text-align: center;
  padding: 40px;
}
.contenedor-gremio {
  display: flex;
  justify-content: center;
  gap: 30px;
  margin-top: 50px;
  flex-wrap: wrap;
}
</style>
 