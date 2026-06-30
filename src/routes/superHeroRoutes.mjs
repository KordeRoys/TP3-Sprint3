//Rutas API para superhéroes
/*
Este archivo define las rutas necesarias para cada operación del controlador
*/

import express from 'express'; 
import {body, validationResult} from 'express-validator';
import {validateUser} from '../middlewares/middlewaresUser.mjs'; 
import { 
    obtenerSuperheroePorIdController, 
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController, 
    obtenerSuperheroesMayoresDe30Controller,
    crearSuperHeroController,
    actualizarPorIdController,
    borrarPorIdController,
    borrarPorNombreController

} from '../controllers/superheroesController.mjs'; 

const router = express.Router();    
        //Parametros de rutas 
router.get('/heroes', obtenerTodosLosSuperheroesController); //router.get define una ruta GET para obtener todos los superhéroes
router.get('/heroes/:id', obtenerSuperheroePorIdController); 
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController); //Lo que esta entre '' se definira como parametros de ruta, el controlador los recibira a traves de req.params y se podran utilizar para realizar la busqueda dinamica en la base de datos 
router.get('/heroes/mayores/30', obtenerSuperheroesMayoresDe30Controller);
/* LA RUTA SERIA /api/heroes/ 
Aqui cambio la direccion de la ruta /api/heroes/mayores-30' porque:
El backend interpreta mayores-30 como un ID de MongoDB (ObjectId), porque existe una ruta del tipo /api/heroes/:id que está "capturando"
 esa petición antes de que llegue a cualquier otra ruta específica. MongoDB intenta convertir el string "mayores-30" a un ObjectId válido,
  y falla porque no tiene el formato correcto (un ObjectId es algo como 507f1f77bcf86cd799439011). */

    //Crear superheroe
router.post('/heroes/crear', validateUser,  crearSuperHeroController);

    //Actualizar superheroe por ID 
router.put('/heroes/id/:id', validateUser, actualizarPorIdController); //PUT
 
    //Borrar superheroes por ID
router.delete('/heroes/id/:id', borrarPorIdController);

    //Borrar superheroe por nombre
router.delete('/heroes/:nombre',  borrarPorNombreController);



export default router; //Exporta el router para que pueda ser utilizado en app.mjs

/* 
La capa de rutas define los endpoints y mapea cada uno a su respectivo controlador, 
permitiendo que las solicitudes HTTP se manejen de forma estructurada y predecible
*/