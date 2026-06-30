//Archivo principal de la aplicaion
/*
Inicializa el servidor, conecta a la base de datos, y carga las rutas para gestionar todas las 
solicitudes relacionadas con superhéroes. 

 */

//const dns = require("dns/promises");
//Forzar servidores DNS: Google y Cloudflare //Aqui no va, va en la carpera config
//dns.setServers(["8.8.8.8", "1.1.1.1"]);




import express from 'express';
import {body, validationResult} from 'express-validator';
import { connectDB } from './config/dbConfig.mjs';
import superHeroRoutes from './routes/superHeroRoutes.mjs';
import usuariosRouter from './routes/usuarios.mjs';
import RouterVillanos from './routes/villanosroute.mjs';
import heroesrouterfront from './routes/superHeroeFront.mjs';



const app = express();
const PORT = process.env.PORT || 3000;


// Middleware para parsear JSON 
app.use(express.json());//.use es un método de Express que se utiliza para montar middleware en la aplicación. En este caso, express.json() es un middleware incorporado que analiza las solicitudes entrantes con cargas útiles JSON y hace que los datos estén disponibles en req.body. Esto es esencial para manejar solicitudes POST o PUT donde se envían datos en formato JSON.

//setear consifguracion del motor de vistas EJS
app.set("view engine", "ejs"); // Configura EJS como el motor de plantillas para renderizar vistas dinámicas. Esto permite generar HTML dinámico basado en datos y lógica del servidor, facilitando la creación de interfaces de usuario interactivas y personalizadas.

app.use('/usuarios', usuariosRouter);

// Configuración de rutas 
app.use('/api', superHeroRoutes); // Todas las rutas de superhéroes estarán bajo el prefijo/atributo /api
 
//ruta fronted/plantillas para el dashboard de heroes
app.use('/dashboard', heroesrouterfront); 


//Rutas de villanos y heroes EJEJMPLO DE CLASE PROFE
//Fronted ruta de villanos (vista)
app.use("/villanos", RouterVillanos);

//Fronted ruta de heroes (vista)
//app.use("/heroes", RouterHeroes);



//Ruta dasboard frontend
//app.use("/dashboard", heroesroutefront);

// Conexión a MongoDB 
connectDB();

// Manejo de errores para rutas no encontradas 
app.use((req, res) => {
    res.status(404).send({ mensaje: "Ruta no es encontrada" });
});


// Iniciar el servidor 
app.listen(PORT, () => { //.listen es un método de Express que inicia el servidor y lo hace escuchar en el puerto especificado. El callback se ejecuta una vez que el servidor está listo para recibir solicitudes, y aquí se imprime un mensaje en la consola indicando que el servidor está escuchando en el puerto definido.
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});



/*
app.mjs centraliza la configuración de la aplicación, conectando a MongoDB y 
cargando las rutas necesarias. Esto permite una configuración modular y fácilmente escalable, asegurando 
que la aplicación esté lista para manejar solicitudes en el entorno de desarrollo o producción.
*/

//Para acceder una vez prendido activo el servidor buscamos en la direccion http://localhost:3000/api/heroes

// Las rutas específicas se configuran en los módulos de enrutador bajo src/routes.
// Si quieres conservar ejemplos de validación, muévelos a un archivo de rutas como src/routes/usuarios.js.

