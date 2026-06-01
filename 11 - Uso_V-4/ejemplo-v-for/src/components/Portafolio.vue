<script setup>

import {ref} from 'vue';
import TarjetaArtistica from './TarjetaArtistica.vue';

const ListaDeProyectos = ref([
    {
        id: 1,
        titulo: 'Proyecto 1',
        detalle: 'Diseño de marca de cervecería artesanal',
        foto: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=400&q=80'
    },
    {
        id: 2,
        titulo: 'Proyecto 2',
        detalle: 'Diseño de UI/UX para aplicación de fitness',
        foto: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80'
    },
    {
        id: 3,
        titulo: 'Proyecto 3',
        detalle: 'Diseño de sitio web para empresa de servicios',
        foto: 'https://images.unsplash.com/photo-1491895200222-0fc4a4c35e18?w=400&q=80'
    }
]);
</script>

<template>

<section class = "seccion-portafolio">
    <h2>Portafolio de Proyectos</h2>

    <p class="subtitulo">Aquí encontrarás algunos de mis trabajos más recientes.</p>
    <div class="galeria">
        
        <TarjetaArtistica 
            v-for="proyecto in ListaDeProyectos" 
            :key="proyecto.id"
            :titulo="proyecto.titulo"
            :descripcion="proyecto.detalle"
            :imagen="proyecto.foto"
        />
    </div>

</section>

</template>

<style scoped>
.section-portafolio {
    padding: 50px 20px;
    background-color: #f5f5f5;
    text-align: center;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    margin: 20px;
}

h2{
    color: #333;
    font-size: 2.5em;
    margin-bottom: 10px;
}

.subtitulo {
    color: #666;
    font-size: 1.2em;
    margin-bottom: 30px;
}

.galeria {
    display: flex;
    justify-content: center;
    gap: 30px;
    flex-wrap: wrap;
}

</style>