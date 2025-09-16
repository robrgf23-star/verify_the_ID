function validarCedula() {
  let cedula = document.getElementById("cedula").value.trim();

  // Validar que tenga exactamente 11 dígitos
  if (!/^\d{11}$/.test(cedula)) {
    document.getElementById("resultado").innerHTML = "⚠️ La cédula debe tener 11 dígitos numéricos.";
    return;
  }

  let suma = 0;
  let multiplicadores = [1, 2]; // alterna 1 y 2

  for (let i = 0; i < 10; i++) {
    let digito = parseInt(cedula.charAt(i));
    let mult = multiplicadores[i % 2];
    let producto = digito * mult;

    // Si es mayor a 9, se suman los dígitos (ejemplo: 12 => 1+2=3)
    if (producto > 9) {
      producto = Math.floor(producto / 10) + (producto % 10);
    }

    suma += producto;
  }

  let verificador = (10 - (suma % 10)) % 10;
  let ultimoDigito = parseInt(cedula.charAt(10));

  if (verificador === ultimoDigito) {
    document.getElementById("resultado").innerHTML = "✅ CÉDULA ES CORRECTA";
  } else {
    document.getElementById("resultado").innerHTML = "❌ CÉDULA ES INCORRECTA";
  }
}
