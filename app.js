

function irLogin(){
  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;
  const password2 = document.getElementById("password2").value;
  var iniciar = true;
  

  /*Revisar si hay campos vacios*/
  if(correo=="" || password==""  || password2=="" ){
    iniciar = false;
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Hay campos vacíos",
    });
  }

  /*Revisar que ambas contraseñas coincidan*/
 if(password != password2){
  iniciar = false;
  Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Las contraseñas no coinciden",
    }); 
 }
   
 /*Revisar los formatos*/
 const passwordRegex = /^[a-zA-Z0-9@#_*$]{6,12}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

if (!passwordRegex.test(password)){
  iniciar = false;
  Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "La contraseña no cumple con el formato solicitado",
      footer: "Debe tener de 6 a 12 caracteres e incluir letras, números y símbolos especiales",
    }); 
}
if (!emailRegex.test(correo)){
  iniciar = false;
  Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "El correo no cumple con el formato solicitado",
    }); 
}
 /*Revisar si ya puedo iniciar*/ 
 if(iniciar){
  Swal.fire({
      icon: "success",
      title: "¡Bienvenido!",
      text: "El registro ha sido exitoso",
    });
    window.location.href = "login.html"; 
 }
 
}

function irRegistrarse(){
window.location.href = "registrarse.html"; 
}

function irIndex(){
  window.location.href = "index.html"; 
}