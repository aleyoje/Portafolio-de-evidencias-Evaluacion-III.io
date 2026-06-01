<template>
  <div class="tarjeta-personaje">
    <img src="https://images.unsplash.com/photo-1714622343884-7494d44b30fa?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Giovanni">
    <h2>Giovanni</h2>
    <p class="clase">Capybara Bárbaro</p>
    
    <div class="nivel-badge">Nivel: {{ nivel }}</div>
    
    <button @click="entrenar">⚔️ Entrenar</button>
  </div>
</template>
 
 
<script setup>

import { ref } from 'vue';
 
 
// Estado INTIMO E INDEPENDIENTE de este componente
const nivel = ref(1);
 
 
function entrenar() {
  nivel.value = nivel.value + 2;
}
</script>
 
 
<style scoped>
.tarjeta-personaje {
  background: linear-gradient(180deg, rgba(255, 181, 45, 0.549), rgba(255, 0, 0, 0.286));
  color: white;
  padding: 20px;
  border-radius: 15px;
  text-align: center;
  width: 250px;
  border: 3px dashed #e2cd56;
  box-shadow: 8px 8px 8px rgba(235, 204, 79, 0.5);
}
img { width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid #f79233; }
h2 { margin: 10px 0 5px 0; color: #fcda55; }
.clase { font-style: italic; color: #ebb00f; margin-bottom: 15px; }
.nivel-badge { background: #e2b42a; padding: 5px 10px; border-radius: 20px; font-weight: bold; margin-bottom: 15px; display: inline-block;}
button { background: #e66c0f; color: #1d2044; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;}
button:hover { transform: scale(1.05); }
</style>