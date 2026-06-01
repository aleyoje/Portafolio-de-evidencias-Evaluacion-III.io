<template>
  <div class="tarjeta-personaje">
    <img src="https://images.unsplash.com/photo-1716064554838-f9ae49db992b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Santiago"/>
    <h2>Santiago</h2>
    <p class="clase">Capybara Ranger</p>
    
    <div class="nivel-badge">Nivel: {{ nivel }}</div>
    
    <button @click="entrenar">⚔️ Entrenar</button>
  </div>
</template>
 
 
<script setup>

  // Aquí podrías usar la imagen si es necesario
import { ref } from 'vue';


// Estado INTIMO E INDEPENDIENTE de este componente
const nivel = ref(1);
 
 
function entrenar() {
  nivel.value = nivel.value + 1;
}
</script>
 
 
<style scoped>
.tarjeta-personaje {
  background: linear-gradient(145deg, #5761cd, #1a1a24);
  color: white;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  width: 250px;
  border: 3px solid #481ad3;
  box-shadow: 8px 8px 8px rgba(72, 26, 211, 0.5);
}
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid #39a763; }
h2 { margin: 10px 0 5px 0; color: #00ffcc; }
.clase { font-style: italic; color: #588ade; margin-bottom: 15px; }
.nivel-badge { background: #b40d21; padding: 5px 10px; border-radius: 20px; font-weight: bold; margin-bottom: 15px; display: inline-block;}
button { background: #27d4bd; color: #2b2d42; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;}
button:hover { transform: scale(1.05); }
</style>