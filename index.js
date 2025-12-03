
document.getElementById("cifrar").addEventListener("click", () => {
  let mensaje = document.getElementById("mensajeOriginal").value;
  let offset = document.getElementById("offset").value;
  document.getElementById("resultado").value = cipher.encode(offset, mensaje);
});


document.getElementById("descifrar").addEventListener("click", () => {
  let mensajeCifrado = document.getElementById("resultado").value;
  let offset = document.getElementById("offset").value;
  document.getElementById("resultado").value = cipher.decode(offset, mensajeCifrado);
});
