// 1. Importamos Express (nuestro recepcionista)
const express = require('express');
const app = express();
 
 
// 2. Definimos el "puerto" (la puerta de tu computadora por donde entrarán los visitantes)
const PUERTO = 3000;
 
 
// ==========================================
// LAS RUTAS (Las salas de tu galería)
// ==========================================
 
 
// Ruta Principal (Cuando el usuario entra a http://localhost:3000/)
app.get('/', function(req, res) {
    // res.send() es lo que el servidor le "envía" a la pantalla del usuario.
    // ¡Puedes enviar etiquetas HTML con estilos CSS en línea!
    res.send(`
        <body style="background-color: #f4f4f9; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #ff3366;">¡Hola Mundo desde mi propio Servidor! 🚀</h1>
            <p>Bienvenido a la sala principal.</p>
        </body>
    `);
});
 
 
// Ruta del Portafolio (Cuando el usuario entra a http://localhost:3000/portafolio)
app.get('/portafolio', function(req, res) {
    res.send(`
        <body style="background-color: #2b2d42; color: white; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #00ffcc;">Mi Portafolio Creativo 🎨</h1>
            <p>Aquí pondré mis mejores diseños muy pronto.</p>
        </body>
    `);
});


// Ruta sobre mí (Cuando el usuario entra a http://localhost:3000/sobre-mi)
app.get('/sobre-mi', function(req, res) {
    res.send(`
        <body style="background-color: #F7A5A5; color: white;font-family: helvetica; text-align: center; padding: 30px;">
            <h1 style="color: #1A2A4F;">Aloo...</h1>
            <p style="color: #FFF2EF;">Hola, mi nombre es Aleyda Ojeda y estudio la carrera de IDGD.</p>
            <ul style="text-align: left;">
                <li style="color: #1A2A4F;">Me gusta el diseño gráfico</li>
                <li style="color: #1A2A4F;">La ilustración</li>
                <li style="color: #1A2A4F;">La animación</li>
            </ul>
        </body>
    `);
});
 
app.use((req, res, next) => {
  res.status(404).send(`
        <body style="background-color: #f4f4f9; font-family: sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #ff3366;">404! Ops... Página inexistente</h1>
            <h2 style="color: #333;">Error 404</h2>
            <p>Lo sentimos, la página que buscas no se encuentra aquí.</p>
        </body>
    `);
});


// ==========================================
// ENCENDIENDO EL SERVIDOR
// ==========================================
app.listen(PUERTO, function() {
    console.log(`📡 El servidor está encendido y escuchando en http://localhost:${PUERTO}`);
    console.log(`Presiona CTRL + C en la terminal cuando quieras apagarlo.`);
}); 