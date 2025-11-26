//capturar rl boton
const boton = document.getElementById("botonSaludo");

//agregar el evento click
boton.addEventListener("click", function(){
    //capturar el valor input
    const nombre = document.getElementById("nombre").value;

    //mostrar el mensaje personalizado
    const mensaje = document.getElementById("mensaje");
    if(nombre == ""){
        alert("Porfavor, escribe tu nombre");
        mensaje.innerText = "Porfavor, escribe tu nombre";
    }else{
        mensaje.innerText = "Hola "+nombre+" bienvenido";
    }
});