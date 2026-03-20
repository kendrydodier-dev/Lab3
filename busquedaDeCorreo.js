
document.addEventListener("DOMContentLoaded",function(){
    const boton = document.getElementById("buscar");
    let resultado = document.getElementById("resultado");

    boton.addEventListener("click",function(){
        
        let correoUsuario = document.getElementById("texto").value;
        
        comprobarCorreo(correoUsuario);

    });

    function comprobarCorreo(correoUsuario){
        let correoValido = null;
        const referencia = "@gmail.com";

        correoValido = correoUsuario.includes(referencia);

        if (correoValido){
            resultado.innerHTML = 
            `<h3> Su correo es valido, en breve el resultado<h3>
            <img src="logo.png" alt="logo_valido">`;
        } else {
            resultado.innerHTML = 
            `<h3> Lo sentimos, su correo no es valido<h3>
            <img src="logo copy.png" alt="logo_novalido">`;
        };

    };

});