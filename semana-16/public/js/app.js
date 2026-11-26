/* 
setInterval( ()=> {
    fetch('https://wwww.server.com/api/mensajes').then( resp => resp.json())
    .then( json => {
        console.log(json)
    })

}, 1000); 
*/
// emit on
// socket.emit('nombre', data )

// socket.on('nombre', ( data) => {  })
/*
    - emit: Emite un evento
    - on:   Escucha un evento
    - "nombre" : El nombre del evento
    -  data: Información enviada / recibidad


*/

const form = document.querySelector('form');
const textMSG = document.querySelector('#textMSG');
const inputName = document.querySelector('#inputName');
const ulMensajes = document.querySelector('#ulList');
const ulUsuarios = document.querySelector('#ulUsuarios');


const socket = io();

let usuarioRegistrado = false;

socket.on('mensaje', (data) => {
    console.log(data);
    mostrarMensajes(data)
})

socket.on('usuario:lista', (usuarios) => {
    mostrarUsuarios(usuarios);
})

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const msg = textMSG.value;
    const user = inputName.value;

    const data = { user, msg }

    if(!user || !msg){
        alert('Complete los campos obligatorios');
        return;
    }

    if(!usuarioRegistrado){
        socket.emit('usuario:conectar', user);
        usuarioRegistrado = true;
    }


    socket.emit('mensaje', data);

    textMSG.value = "";

})

function mostrarMensajes(mensajes){
    ulUsuarios.innerHTML = "";
    mensajes.forEach(element => {
        ulMensajes.innerHTML +=`<li>
                                    <strong> ${element.user} </strong>
                                    <span>  ${element.msg}</span>
                                </li>`
    });
}

// Revisar!
function mostrarUsuarios(usuarios){
    console.log(usuarios.length)
   ulUsuarios.innerHTML = "";
    usuarios.forEach( ( usuario ) => {
        const nombre = usuario[1]
        console.log(nombre)
        ulUsuarios.innerHTML += `<li>${nombre} </li>`
    });
}


