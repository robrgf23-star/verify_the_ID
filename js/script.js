function validarCedula() {
  let cedula = document.getElementById("cedula").value.trim();
  const resultado = document.getElementById("resultado");

  // Quitar guiones y espacios
  cedula = cedula.replace(/[-\s]/g, "");

  // Verificar formato
  if (cedula.length !== 11 || isNaN(cedula)) {
    resultado.textContent = "❌ CÉDULA INCORRECTA (Formato inválido)";
    resultado.style.color = "red";
    return;
  }

  // Aplicar algoritmo Módulo 10
  let suma = 0;
  for (let i = 0; i < 10; i++) {
    let digito = parseInt(cedula.charAt(i));
    if (i % 2 !== 0) {
      digito *= 2;
      if (digito > 9) digito -= 9;
    }
    suma += digito;
  }

  const verificador = (10 - (suma % 10)) % 10;
  const ultimo = parseInt(cedula.charAt(10));

  if (verificador === ultimo) {
    resultado.textContent = "✅ CÉDULA ES CORRECTA";
    resultado.style.color = "green";
  } else {
    resultado.textContent = "❌ CÉDULA INCORRECTA";
    resultado.style.color = "red";
  }
}
