const express = require("express");
const cors = require("cors");

const app = express();

// const carga = textContent = "Cargando datos...";

//Peticiones CORS para permitir solicitudes desde el frontend
app.use(cors());

//public accesible a navegador
app.use("/public", express.static("public"));

//app.use(express.json());


const ListaCuerposCelestes = [
    
    {
        id: 1,
        clase: "Galaxia",
        descripcion: "es una inmensa agrupación cósmica de estrellas, polvo cósmico, gas y materia oscura, unidos por la fuerza de gravedad. ",
        icono: "/public/icons/galaxia-CC.png",
        caracteristicas: {
            tamaño: "las galaxias pueden variar en tamaño desde unos pocos miles de años luz hasta cientos de miles de años luz de diámetro.",
            composición: " usualmente por estrellas, gas y polvo.",
            forma: "espiral barrada, elíptica o irregular."
        }
    },

    {
        id: 2,
        clase: "Estrella",
        descripcion: "las estrellas son enormes esferas de gas, principalmente hidrógeno y helio, que brillan intensamente gracias a la energía producida por reacciones de fusión nuclear en sus núcleos.",
        icono: "/public/icons/estrella-CC.png",
        caracteristicas: {
            tamaño: "varían de manera colosal.",
            composición: "hechas de gas en estado de plasma, principalmente compuestas por hidrógeno y helio.",
            forma: "esférica."
        }
    
    },

        {
            id: 3,
            clase: "Cuásar",
            descripcion: "Es un tipo de objeto astronómico extremadamente luminoso localizado en el centro de algunas galaxias activas.",
            icono: "/public/icons/quasar-CC.png",
            caracteristicas: {
                tamaño: "Debido a que emiten mucha luz pueden alcanzar un tamaño similar al de nuestro propio sistema solar.",
                composición: "compuestos por gas, polvo estelar y restos de materia que orbitan el agujero negro.",
                forma: "un disco brillante."
            }
        }

]

app.get("/api/ListaCuerposCelestes", (req, res) => {
  res.json(ListaCuerposCelestes);
});

app.listen(3000, function () {
  console.log("Servidor funcionando en http://localhost:3000/api/ListaCuerposCelestes");
});
