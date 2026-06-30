/**/
//Configuracion del Modulo de Rutas, para estructurar las rutas en modulos
import express from 'express';
import {validateUser} from "../middlewares/middlewaresUser.mjs";
import {body, validationResult} from 'express-validator';
//body registra las respuestas, declara las reglas de validacion sobre campos del req.body. Devuelv un moddleware
//validationResult guarda los errores en la constante errors y lee los errores que body() acumuló en la request y los expone.

const router = express.Router(); //express.Router() crea un nuevo enrutador de Express, que es un objeto que se usa para manejar rutas específicas. Esto permite organizar las rutas en módulos separados, lo que mejora la mantenibilidad y la claridad del código.

/*
// Obtener todos los usuarios = GET(leer)
router.get('/', (req, res) => {
    res.send('Aquí está la lista de todos los usuarios');
});
 

// Obtener un usuario específico por ID = GET(leer)
router.get('/:id', (req, res) => {
    const { id } = req.params; //params es un objeto que contiene los parámetros de la ruta, en este caso el ID del usuario
    res.send(`Aquí está la información del usuario con ID: ${id}`);
});


// Crear un nuevo usuario = POST(crear)
router.post('/', (req, res) => {
    const nuevoUsuario = req.body;//body es un objeto que contiene los datos enviados en el cuerpo de la solicitud, en este caso los datos del nuevo usuario
    res.send(`Nuevo usuario creado con los datos: ${JSON.stringify(nuevoUsuario)}`);
});


// Actualizar un usuario por ID = PUT(actualizar)
router.put('/:id', (req, res) => {
    const { id } = req.params; 
    const datosActualizados = req.body;
    res.send(` Usuario con ID: ${id} ha sido actualizado con los datos: 
    ${JSON.stringify(datosActualizados)}`);// JSON.stringify() convierte un objeto JavaScript en una cadena JSON, lo que facilita la visualización de los datos en la respuesta.
});


// Eliminar un usuario por ID = DELETE(eliminar)
router.delete('/:id', (req, res) => {
    const { id } = req.params; 
    res.send(`Usuario con ID: ${id} ha sido eliminado`);
});
*/
//-----------------Ejemplos de express validator---------

//Sin validacion
router.post('/sinValidacion', (req, res) =>{
    const {name, email} = req.body;
    console.log("sin validacion", req.body);
    res.send(req.body);
});

//Con Validacion 
//Ruta post para crear un nuevo usuario , con validaciones en el body harcodeadas
router.post("/conValidacion",
    
    //Middleware 1: valida que el campo "name" no este vacio
    // Si falla, guarda el error internamente en la request y llama a next() igual.
    //No corta el flujo: acumula el error para que el handler lo lea despues.
    //Si el campo "name"  esta vacio , se genera un error con el mensaje "Nombre es requerido".
    //Este middleware se ejecuta antes del handler final, y si hay errores se almacenan para que el handler los pueda revisar posteriormente.
    body("name")
        .notEmpty().withMessage("Nombre es requerido")
        // isLength permite validar longitud minima y/o macima del string.
        .isLength({ min: 4 }).withMessage("El nombre debe tener al menos 4 caracteres"),
    
    //Middleware 2: valida que el campo "email" tenga formato valido
    body("email").isEmail().withMessage("un Email valido requerido"),
    //Handler final: se ejecuta despues de que ambos body corrieron.
    (req, res,) => {
        //validationResult devuelve un objeto que representa el resultado de las validaciones realizadas en la solicitud
        //Este objeto tiene un metodo isEmpty() para vereficar si hubo errores y un metodo array() para obtener los errores en formato array.
        const errors = validationResult(req);
        //Si hay al menos un error, responde 400 y corta el flujo con return
        //.array() convierte los errores en un array de objetos {field, messaje,..}
        if (!errors.isEmpty()) {
            console.log(errors.array());
            return res.status(400).json({ errors: errors.array() });
        }
        //Si llegamos acá, todas las validaciones pasaron. Procesamos normalmente.
        const {name, email} = req.body;
        console.log("validacion exitosa",req.body);
        res.send(req.body); 
}); 


router.post("/conValidacionMiddleware",
    //validateSUperUser: corre las reglas de validacion y, si hay errores, responde 400.
    //Si todo esta bien llama a next() y el handler toma el control.
    //validateSuperUser
    validateUser, //Este es el middleware. El handler final se ejecutará solo si validateUser llama a next() sin errores.
    (req, res) => {
        //SI llegamos acá, todas las validaciones pasaron. Procesamos normalmente
        const {name, email} = req.body;
        console.log("validacion exitosa",req.body);
        res.send(req.body); 
    }

);


export default router; 
