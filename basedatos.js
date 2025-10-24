const firebaseConfig = {
  apiKey: "AIzaSyAnzAPIokvQrlsFKHZPkheUhG7Fm7Z4H9U",
  authDomain: "gimnasio-784b6.firebaseapp.com",
  projectId: "gimnasio-784b6",
  storageBucket: "gimnasio-784b6.firebasestorage.app",
  messagingSenderId: "299760925444",
  appId: "1:299760925444:web:52c251ee35ecf993f2ae51",
  measurementId: "G-VD71TRB70E"
};


    firebase.initializeApp(firebaseConfig);
    const database = firebase.database();

function crearUsuario(){
    const name = document.getElementById("nombre").value;
    const horario = document.getElementById("horario").value;
    const disponibilidad = document.getElementById("disponibilidad").value;

    const nuevo = database.ref("clases/"+nombre);

    nuevo.set({
      nombre: name,
      horario: horario,
      disponibilidad: disponibilidad
    });
}

function eliminarUsuario(nombre) {
  if (confirm(`¿Seguro que deseas eliminar a ${nombre}?`)) {
    const ref = database.ref("clases/" + nombre);

    ref.remove()
      .then(() => {
        alert("Usuario eliminado correctamente");
        mostrarUsuarios(); // 🔄 actualiza la tabla automáticamente
      })
      .catch((error) => {
        console.error("Error al eliminar:", error);
      });
  }
}

function mostrarUsuarios() {
  const ref = database.ref("clases");

  ref.once("value")
  .then((snapshot) => {
    const data = snapshot.val();
    const tabla = document.getElementById("ramirez");
    tabla.innerHTML = ""; 

    for (let key in data) {
      const clase = data[key];
      tabla.innerHTML += `
        <td><b>${clase.nombre}</b></td>
        <td>${clase.horario}</td>
        <td>${clase.disponibilidad}</td>
        <td>
            <button class="btn btn-sm btn-warning" onclick="modificarUsuario('${clase.nombre}', '${clase.horario}', '${clase.disponibilidad}')">
              <i class="bi bi-pencil-square"></i>
            </button>
            <button class="btn btn-sm btn-danger" onclick="eliminarUsuario('${clase.nombre}')">
              <i class="bi bi-trash"></i>
            </button>
          </td>
      `;
    }
  })
  .catch((error) => {
    console.error("Error al mostrar:", error);
  });
}

function modificarUsuario(nombre, horario, disponibilidad) {

 const nombreNuevo = prompt('Escriba el nombre de la clase', nombre);
 const horarioNuevo = prompt('Escriba el horario', horario);
 const disponibilidadNuevo = prompt('Escriba la disponibilidad', disponibilidad);

  const ref = database.ref("clases/" + nombre);

  ref.update({
    nombre: nombreNuevo,
    horario: horarioNuevo,
    disponibilidad: disponibilidadNuevo
  })
  .then(() => {
    alert("Usuario modificado correctamente");
    mostrarUsuarios();  
  })
  .catch((error) => {
    console.error("Error al modificar:", error);
  });
}


  window.onload = function() {
    /*document.getElementById("my_audio").play();*/
     mostrarUsuarios();
  }