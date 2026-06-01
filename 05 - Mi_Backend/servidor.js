const express = require('express');
const cors = require('cors');
const app = express();

// Le decimos a express que permita peticiones desde cualquier Frontend//
app.use(cors());

// Nuestra Base de datos faltan: (in simple arreglo de Objetos)//
const misPersonajes = [
    {
        Id: 1,
        Nombre: "Goku",
        Poder: "Kamehameha",
        Imagen: "https://images.unsplash.com/photo-1698897549058-ed1b5714d9a0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29rdXxlbnwwfHwwfHx8MA%3D%3D",
        Amigo: "Vegeta"
    },

    {
        Id: 2,
        Nombre: "Vegeta",
        Poder: "Final Flash",
        Imagen: "https://images.unsplash.com/photo-1748166145660-49be9e37c5c8?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Amigo: "Goku"
    },

    {
        Id: 3,
        Nombre: "Piccolo",
        Poder: "Makankosappo",
        Imagen: "https://upload.wikimedia.org/wikipedia/en/0/00/Piccolo_Dragon_Ball.png",
        Amigo: "Goku"
    },

    {
        Id: 4,
        Nombre: "Gohan",
        Poder: "Masenko",
        Imagen: "https://images.unsplash.com/photo-1778645084458-f41136411390?q=80&w=1026&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Amigo: "Goku"
    },

    {
        Id: 5,
        Nombre: "Trunks",
        Poder: "Burning Attack",
        Imagen: "https://upload.wikimedia.org/wikipedia/en/a/a8/Trunks_Dragon_Ball.jpg",
        Amigo: "Goku"
    }
];

app.get('/api/personajes', function (req, res) {
    res.json(misPersonajes);
});

//Encendemos el servidor//

app.listen(3000, function () {
    console.log("API funcionando en http://localhost:3000/api/personajes");
});