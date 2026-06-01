<template>
<section class="seccion-portafolio">
<h2>Catalogo en tiempo real</h2>
<p class = "subtitulo">Explora nuestra colección de proyectos en desarrollo</p>

<div v-if="cargando" class="estado-carga">
    <h2>Cargando proyectos...</h2>
</div>

<div v-else class="galeria">
    <TarjetaArtistica 
    v-for="item in listaDeProyecto" 
    :key="item.id" 
    :titulo="item.title"
    :descripcion="item.description"
    :imagen="item.thumbnail"/>

</div>

</section>
</template>

<script setup>
import {ref} from 'vue';
import TarjetaArtistica from "./TarjetaArtistica.vue";

const listaDeProyecto = ref([]);
const cargando = ref(true);

fetch("https://dummyjyson.com/products")
    .then(respuesta => respuesta.json())
    .then(datos => {
        listaDeProyecto.value = datos.products;
        cargando.value = false;
    })
    .catch(error => {
        console.error("Error al cargar los datos:", error);
        cargando.value = false;
    });


</script>

<style scoped>

.seccion-portafolio {
    background-color: #f5f5f5;
    padding: 50px 20px;
    border-radius: 15px;
    margin: 20px;
    text-align: center;
}

.estado-carga {
    padding: 50px;
    color: red;
    animation:alternate 1s parpadeo infinite;

}

@keyframes latido{
    0%, 100%{opacity: 1;}
    50%{opacity: 0.5;}
}

.galeria {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 30px;

}

</style>