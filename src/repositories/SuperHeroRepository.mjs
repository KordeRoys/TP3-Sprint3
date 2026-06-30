//Implementacion CRUD de SuperHero

import superHero from '../models/SuperHero.mjs';
import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }

    async obtenerTodos() {
        return await SuperHero.find({});
    }

    async buscarPorAtributo(atributo, valor) {
         //se crea un filtro dinamico utilizando una sintaxis de corchetes para acceder a la propiedad del objeto y se utiliza el valor proporcionado para buscar en la base de datos
        const filtro = { [atributo]: valor }; //Atributo es el nombre del campo y valor es el valor que se busca en ese campo
        return await SuperHero.find(filtro);
    }

    async obtenerMayoresDe30() {
        //$gt es un operador de mongoDB que sirve para condicionar un dato de mayor a un valor en este caso el 30 
        return await SuperHero.find({ edad: { $gt: 30 } });
    }

     //Tp1-----------
     
   
    async crearSuperheroes(datos){//post
        const Heroe = new SuperHero(datos); //Metodo new crea una nueva clase con los datos y los instancia en una nueva constante y luego se ejecuta con save
        return await Heroe.save(); //Funcion save guarda nuevo heroe
    }

    async actualizarHeroe(id, datosActualizados){//put
         return await SuperHero.findByIdAndUpdate(id, datosActualizados, { returnDocument: 'after' }); //findByIdAndUpdate busca un documento por su ID y lo actualiza con los datos proporcionados, esta opción devuelve el documento actualizado
        /*Aqui se realizo un cambio en el tp3 solo para evitar un mensaje de Warning de mongoose
        (node:21592) [MONGOOSE] Warning: mongoose: the new option for findOneAndUpdate() and findOneAndReplace() is deprecated. Use returnDocument: 'after' instead.
(Use    node --trace-warnings ... to show where the warning was created) */
    }  
    
    async borrarPorId(id){ //delete Por ID
        return await SuperHero.findByIdAndDelete(id);
    } 

    async borrarPorNombre(nombre){ //delete Por Nombre
        return await SuperHero.findOneAndDelete({ nombreSuperHeroe: nombre }); //findOneAndDelete busca un documento que coincida con el criterio proporcionado y lo elimina, en este caso se busca por el campo nombre
    }

}
export default new SuperHeroRepository();

/*
SuperHeroRepository.mjs implementa los métodos definidos en la interfaz, 
interactuando directamente con MongoDB a través de Mongoose para realizar operaciones de datos.
 La centralización de estas operaciones en el repositorio mejora la organización y garantiza que el acceso a los 
datos se realice de manera controlada y uniforme. 
*/