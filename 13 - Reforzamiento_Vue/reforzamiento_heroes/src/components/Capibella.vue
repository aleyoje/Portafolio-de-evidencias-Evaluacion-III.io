<template>
  <div class="tarjeta-personaje">
    <img src="https://images.unsplash.com/photo-1595017013941-cab3d4c8d02f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Capibella">
    <h2>Capibella</h2>
    <p class="clase">Capybara Hechicera</p>
    
    <div class="nivel-badge">Nivel: {{ nivel }}</div>
    
    <button @click="entrenar">⚔️ Entrenar</button>
  </div>
</template>
 
 
<script setup>
import { ref } from 'vue';
 
 
// Estado INTIMO E INDEPENDIENTE de este componente
const nivel = ref(1);
 
 
function entrenar() {
  nivel.value = nivel.value + 3;
}
</script>
 
 
<style scoped>
.tarjeta-personaje {
  background: linear-gradient(-145deg, #4b236d, #5f5f8a);
  color: rgb(216, 151, 194);
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  width: 250px;
  border: 5px dotted #efc250;
  box-shadow: 8px 8px 8px rgba(107, 36, 220, 0.5);
}
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid #f6cf5d; }
h2 { margin: 10px 0 5px 0; color: #d6b35c; }
.clase { font-style: italic; color: #bca2f5; margin-bottom: 15px; }
.nivel-badge { background: #3f3158; padding: 5px 10px; border-radius: 20px; font-weight: bold; margin-bottom: 15px; display: inline-block;}
button { background: #2c0b24; color: #c3a0d8; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;}
button:hover { transform: scale(1.05); }
</style>