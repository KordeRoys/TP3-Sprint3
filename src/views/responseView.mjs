//Capa de presentacion
//Funciones para mostrar datos de superhéroes

export function renderizarSuperheroe(superheroe) { 
    return { 
        id: superheroe.id || superheroe._id, //Se utiliza superheroe.id para obtener el ID del superhéroe, pero si no está disponible, se utiliza superheroe._id, que es el formato utilizado por MongoDB para los identificadores de documentos. Esto garantiza que la función pueda manejar ambos casos, ya sea que el superhéroe tenga un ID asignado o esté utilizando el formato de MongoDB.
        Nombre: superheroe.nombreSuperHeroe, 
        "Nombre Real": superheroe.nombreReal, 
        Edad: superheroe.edad, 
        "Planeta de Origen": superheroe.planetaOrigen, 
        Debilidad: superheroe.debilidad, 
        Poderes: superheroe.poderes, 
        Aliados: superheroe.aliados, 
        Enemigos: superheroe.enemigos 
    };   
}; 

export function renderizarListaSuperheroes(superheroes) { 
    return superheroes.map(superheroe => renderizarSuperheroe(superheroe));
} 

/*  
 La capa de vistas organiza la presentación de los datos, facilitando la lectura y el 
acceso a la información en un formato estándar para el cliente. Esto mejora la separación de 
responsabilidades y permite mantener la lógica de presentación en un único lugar.
*/