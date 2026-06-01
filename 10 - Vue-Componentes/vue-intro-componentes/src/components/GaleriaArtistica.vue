<script setup>
import TarjetaArtistica from './TarjetaArtistica.vue';
</script>

<template>

  <div class="galeria">
    
    <TarjetaArtistica />
    <TarjetaArtistica />
    <TarjetaArtistica />
    <TarjetaArtistica />
    
  </div>

</template>

<style scoped>
.galeria {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 50px;
  flex-wrap: wrap;
}

</style>