//Interfaz CRUD

class IRepository {
    obtenerPorId(id) {
        throw new Error("Método 'obtener PorId()' no implementado");
    }
    obtenerTodos() {
        throw new Error("Método 'obtener Todos ()' no implementado");
    }
    buscarPorAtributo(atributo, valor) {
        throw new Error("Método 'buscarPorAtributo()' no implementado");
    }
    obtenerMayoresDe30() {
        throw new Error("Método 'obtener Mayores De30()' no implementado");
    }
    crearSuperheroes(datos) {
        throw new Error("Método 'crearSuperheroes()' no implementado");
    }
    actualizarHeroe(id, datosActualizados) {
        throw new Error("Método 'actualizarHeroe()' no implementado");
    }
    borrarPorId(id){
         throw new Error("Método 'borrarPorId()' no implementado");
    }
    borrarPorNombre(nombre){
        throw new Error("Método 'borrarPorNombre()' no implementado");
    }


}
export default IRepository;

/* 
 La interfaz IRepository.mjs proporciona una abstracción de los métodos CRUD 
que deben ser implementados por cualquier repositorio. Esto asegura que todas las clases de repositorio 
mantengan consistencia en sus métodos, mejorando la mantenibilidad y facilitando cambios futuros en la 
implementación. 
*/