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

const socket = io();

socket.on('mensaje', (data) => {
    console.log(data);
    mostrarMensajes(data)
})

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = textMSG.value;
    const user = inputName.value;

    const data = { user, msg }


    socket.emit('mensaje', data);

    textMSG.value = "";

})

function mostrarMensajes(mensajes){
    console.log(mensajes)
    //ulMensajes.innerHTML = "";
    mensajes.forEach(element => {
        ulMensajes.innerHTML +=`<li>
                                    <strong> ${element.user} </strong>
                                    <span>  ${element.msg}</span>
                                </li>`
    });
}
