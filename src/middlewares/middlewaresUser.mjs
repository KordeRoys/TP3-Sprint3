import {body, validationResult} from "express-validator";
//https://express-validator.github.io/docs/api/validation-chain
/* Ejejmplo en clase
export const validateUser = [
    body("nombreSuperHeroe") //body es un método de express-validator que se utiliza para validar campos específicos en el cuerpo de la solicitud (req.body). En este caso, se está validando el campo "Nombre" del cuerpo de la solicitud.
        .trim() //Elimina espacios al inicio y al final del string, ayuda a evitar errores de validación causados por espacios no deseados.
        .notEmpty().withMessage("El nombre del superhéroe es requrido")
        .isLength({ min: 3 }).withMessage("El nombre del superhéroe debe tener al menos 3 caracteres")
        .isLength({ max: 60 }).withMessage("El nombre del superhéroe no puede superar los 60 caracteres"),
    body("edad")
        .trim()
        .notEmpty().withMessage("La edad es reuqrida")
        .isInt({ min: 0 }).withMessage("La edad debe ser un número entero mayor o igual a 0"),
    body("poderes")
        .isArray({ min: 1}).withMessage("Los poderes deben ser un array con la con al menos un elemento"),
        // body ("poderes.*") se refiere a cada elemento del array "poderes". Es una forma de validar cada poder individualmente.
    body("poderes.*")
        .isString().withMessage("Cada poder debe ser un string")
        .trim()
        .isLength({ min: 3 }).withMessage("Cada poder debe tener al menos 3 caracteres")
        .isLength({ max: 60 }).withMessage("Cada poder no puede superar los 60 caracteres"),
        //Este es el middleware final que revisa si hubo errores de validación. Si los hay, respondo con un 400 y los detalles de los errores.
        // Si no, llama a next() para continuar al controlador.
        (req, res, next) => {
            // la libreria validationResult(req) recoge los resultados de las validaciones anteriores.
            const errors = validationResult(req);
            //Si no está vacio, significa que hubo errores de validacion.
        if (!errors.isEmpty()) { //!= es operador de negacion, si errors no esta vacio, entonces hay errores.
            //Si hay errores, respondemos con un estatus 400 y un JSON que contiene los detalles de los errores.
            return res.status(400).json({ errors: errors.array() });
        }
        next();
        },      
];*/
export const validateUser = [
    body("nombreSuperHeroe") 
        .trim() 
        .notEmpty().withMessage("El nombre del superhéroe es requrido")
        .isLength({ min: 3 }).withMessage("El nombre del superhéroe debe tener al menos 3 caracteres")
        .isLength({ max: 60 }).withMessage("El nombre del superhéroe no puede superar los 60 caracteres"),
    body("nombreReal") 
        .trim()  
        .notEmpty().withMessage("El nombre real del superhéroe es requrido")
        .isLength({ min: 3 }).withMessage("El nombre real del superhéroe debe tener al menos 3 caracteres")
        .isLength({ max: 60 }).withMessage("El nombre real del superhéroe no puede superar los 60 caracteres"),
    body("edad")
        .trim()
        .notEmpty().withMessage("La edad es reuqrida")
        .isInt({ min: 0 }).withMessage("La edad debe ser un número entero mayor o igual a 0"),
    body("poderes")
        .isArray({ min: 1}).withMessage("Los poderes deben ser un array con la con al menos un elemento"),
        
    body("poderes.*")
        .isString().withMessage("Cada poder debe ser un string")
        .trim()
        .isLength({ min: 3 }).withMessage("Cada poder debe tener al menos 3 caracteres")
        .isLength({ max: 60 }).withMessage("Cada poder no puede superar los 60 caracteres"),
        
        (req, res, next) => {
            // la libreria validationResult(req) recoge los resultados de las validaciones anteriores.
            const errors = validationResult(req);
            //Si no está vacio, significa que hubo errores de validacion.
        if (!errors.isEmpty()) { //!= es operador de negacion, si errors no esta vacio, entonces hay errores.
            //Si hay errores, respondemos con un estatus 400 y un JSON que contiene los detalles de los errores.
            return res.status(400).json({ errors: errors.array() });
        }
        next();
        },      

];
