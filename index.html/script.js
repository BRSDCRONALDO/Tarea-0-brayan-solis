function enviarDatos() {
  const nombres = document.getElementById("nombres").value;
  const apellidos = document.getElementById("apellidos").value;
  const telefono = document.getElementById("telefono").value;
  const correo = document.getElementById("correo").value;
  const fecha = document.getElementById("fecha").value;
  const mensaje = document.getElementById("mensaje").value;

  const datos = {
    nombres,
    apellidos,
    telefono,
    correo,
    fecha,
    mensaje
  };

  // Guardar en el LocalStorage
  localStorage.setItem("formularioDatos", JSON.stringify(datos));

  alert("Datos guardados exitosamente en el navegador.");
}

