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

function nombreDe( socket){
    return usuarios[ socket.id];
}

// Detectamos conexiones
io.on('connection', ( socket ) => {


    socket.on('usuario:conectar', (nombre) => {
        usuarios[ socket.id] = nombre;
        console.log( `Usuario conectado: ${nombre}`);

        // Emitimos a todos los usuarios la lista de usuarios
        io.emit( 'usuario:lista', listarUsuarios() )
    })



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
        const nombre = nombreDe( socket);
        // ELiminamos al usuario del registro
        delete usuarios[ socket.id ];
        if( nombre ){
            console.log(`Usuario ${nombre} Desconectado :(`);
            // Informamos el nuevo listado de usuario a todos lo clientes
            io.emit('usuario:lista', listarUsuarios());

        }
    });
});

server.listen( PORT, () => {
    console.log(`Servidor Web en el puerto ${PORT}`);

})