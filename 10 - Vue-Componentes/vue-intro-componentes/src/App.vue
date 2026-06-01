<script setup>
import GaleriaArtistica from './components/GaleriaArtistica.vue';
import TarjetaArtistica from './components/TarjetaArtistica.vue';
</script>

<template>
  <main class = "contenedor-principal">

    <h1>Bienvenido a mi sitio de arte</h1>

    
    
    <div >
      <GaleriaArtistica />
    </div>
    
    <!-- <div class="galeria">

      <TarjetaArtistica />
      <TarjetaArtistica />
      <TarjetaArtistica />

    </div> -->
  </main>
</template>

<style scoped>

.contenedor-principal{
  background-color: #f5f5f5;
  min-height: 100vh;
  padding: 40px;
  color: white;
  text-align: center;
  font-family: "Arial", sans-serif;
}

/* .galeria {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
  flex-wrap: wrap;
} */

</style>
