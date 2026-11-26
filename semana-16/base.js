import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer( app);
const PORT = 5000;

const io = new Server( server);

app.use( express.static('public'));


const mensajes = [];
// Alamacena los usuarios conectados, con la clave socket.id
const usuarios = {};

function listarUsuarios(){
     return Object.entries(  usuarios );
}

// Detectamos conexiones
io.on('connection', ( socket ) => {
    console.log(`Cliente conectado :) ${socket.id}`);

    // socket.emit('mensaje', mensajes);

    socket.on('mensaje', (data) => {
        console.log(`Nuevo mensaje recibido desde un cliente socket ${socket.id}`);
        console.log({ data });
        mensajes.push( data);

        //socket.emit('mensaje', mensajes);
        io.emit('mensaje', mensajes);
        
        io.to('sala').emit('mensaje', mensajes);

    })

    socket.on('disconnect', () => {
        console.log(`Cliente desconectado :( ${socket.id}`)
    });
});

server.listen( PORT, () => {
    console.log(`Servidor Web en el puerto ${PORT}`);

})