import express from "express";
import {getDashboardController} from "../controllers/superheroesController.mjs";

const router = express.Router();
//Ruta para mostrar el dashboard con la lista de heroes dese el controlador nuevo
router.get("/", getDashboardController);



//Ruta para mnostrar el formulario de creacion de un nuevo heroes
router.get("/nuevo", (req, res) => {
    res.render("addSuperhero"); //Como es un superheroe nuevo solo le pasamos la plantilla
});


//Ruta para mostrar el formulario de edicion de un heroe existente
router.get("/edit/:id", async (req, res) => { //async sirve para manejar operaciones asincronas dentro de la funcion, en este caso la peticion fetch para obtener los datos del heroe a editar
    const respuesta = await fetch( //fetch es una funcion para hacer peticiones HTTP desde el servidor, en este caso se hace una peticion GET a la ruta de obtener un heroe por ID para obtener los datos del heroe a editar
        `http://localhost:3000/api/heroes/${req.params.id}`, //req.params.id es el ID del heroe que se obtiene de la URL, y se inserta en la ruta para obtener los datos del heroe a editar
    );
    const heroe = await respuesta.json(); //Aqui transformamos la respuesta de la peticion fetch a formato JSON para poder trabajar con los datos del heroe en la plantilla de edicion
    heroe.id = req.params.id; //Agrega el id al objeto para que el formulario pueda enviar la ruta PUT correcta
    if (!heroe) { //Aqui comprobamos si el heroe existe, si no existe se muestra un mensaje de error
        return res.status(400).send("Heroe no encontrado");
    }
    res.render("editSuperheroe", {heroe}); //En este 
});

export default router;

// // ruta para mostrar el dashboard consumiendo la API de el backend
// // router.get("/", async (req, res) => {
// //   const respuesta = await fetch(`http://localhost:3000/api/heroes`);
// //   // convertimos la respuesta a JSON para obtener los datos de los héroes
// //   const heroes = await respuesta.json();
// //   // Renderizar la vista "dashboard" y pasar los datos de los héroes
// //   res.render("dashboard", { heroes });
// // });