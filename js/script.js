function validarCedula() {
  let cedula = document.getElementById("cedula").value.trim();
  const resultado = document.getElementById("resultado");

  // Quitar guiones y espacios
  cedula = cedula.replace(/[-\s]/g, "");

  // Validar que tenga 11 dígitos y sea numérica
  if (!/^\d{11}$/.test(cedula)) {
    resultado.textContent = "❌ CÉDULA INCORRECTA (Formato inválido)";
    resultado.className = "incorrecto";
    return;
  }

  let suma = 0;
  const multiplicadores = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2];

  for (let i = 0; i < 10; i++) {
    let producto = parseInt(cedula[i]) * multiplicadores[i];
    if (producto > 9) producto = Math.floor(producto / 10) + (producto % 10);
    suma += producto;
  }

  const resto = suma % 10;
  const digitoVerificador = resto === 0 ? 0 : 10 - resto;
  const ultimoDigito = parseInt(cedula[10]);

  if (digitoVerificador === ultimoDigito) {
    resultado.textContent = "✅ CÉDULA ES CORRECTA";
    resultado.className = "correcto";
  } else {
    resultado.textContent = "❌ CÉDULA INCORRECTA";
    resultado.className = "incorrecto";
  }
}
