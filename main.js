const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
let turnos = []; //ARREGLO
let nextId = 0; //Estado inicial para automatizar la identificación

app.get('/turnos', (req, res) => {res.json(turnos);}); //READ -- Devuelve la lista completa de turnos actual

app.post('/turnos', (req, res) => {
    const {nombreCliente, servicio} = req.body;
    if(!nombreCliente || !servicio){return res.status(400).send("DATOS FALTANTES: Ingrese el nombre del cliente y el servicio que va a atender");}
    const turno = {
        id: nextId++,
        nombreCliente,
        servicio,
        status: "PENDIENTE",
        horaLlegada: new Date().toLocaleString("es-MX", {dateStyle: "short", timeStyle: "short"})
    };
    turnos.push(turno);
    res.status(201).json(turno);
}); //CREATE -- Recibe un JSON con el nombre del cliente, genera el ID, asigna "PENDIENTE" y lo guarda en el arreglo

app.put('/turnos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const turno = turnos.find(t => t.id === id);
    const{status} = req.body;
    const estadosValidos = ["PENDIENTE", "ATENDIENDO", "ATENDIDO"];
    if(!turno){return res.status(404).send("TURNO NO ENCONTRADO");}
    if(!estadosValidos.includes(status)){return res.status(400).send("INVÁLIDO: Ingrese PENDIENTE, ATENDIENDO o ATENDIDO");}
    turno.status = req.body.status;
    res.json(turno);
}); //UPDATE -- Busca el tunro por su ID y actualiza su estado

app.delete('/turnos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = turnos.findIndex(t => t.id === id);
    if(index === -1){return res.status(404).send("TURNO NO ENCONTRADO");}
    turnos.splice(index,1);
    res.send('ELIMINADO');
}); //DELETE -- Busca el turno por ID y lo elimina del arreglo

app.listen(PORT, () => {console.log(`Servidor en http://localhost:${PORT}`);}); //RECEPTOR