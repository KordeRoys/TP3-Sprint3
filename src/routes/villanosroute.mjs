import express from "express";
import router from "./superHeroRoutes.mjs";
const roputer = express.Router();
//datos de ejemplo para villanos
const villanos = [
    {id: 1, nombre:"Joker,", poder: "Caos y anarquia"},
    {id: 2, nombre:"Lex Luthor", poder:"Genio y recursos ilimitados"},
];

router.get("/villanos", async (req, res) => {
    //Renderiza la vista "viewvillanos" y les pasa el array de villanos como variable
    //en la respuesta el parametro es el nombre de la vista(viewvillanos.ejs),
    //el segundo es un objeto con los datos que queremos pasar a la vista 
    //res.render("viewvillanos", {villanos});
    res.render("viewvillanos", {villanos}); //viewvillanos es el nombre del archivo para la vista
});

//Ruta para mostrar el detalle de un villano especifico
router.get("/id", (req,res) =>{
    //Busca el villano por su id en el array de vilanos
    const villano = villanos.find((u) => u.id === parseInt(req.params.id));
    if (!villano) {
        return res.status(404).send("Vilano no encontrado");
    }
    res.render("villanoDetalle", { villano });
});

export default router;