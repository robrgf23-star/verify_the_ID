// Aseguramos que el script se ejecute solo cuando el DOM esté completamente cargado.
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const cedulaInput = document.getElementById("cedula");
    const validarButton = document.getElementById("validar-btn"); // Usamos el ID del botón
    const resultadoDiv = document.getElementById("resultado");

    // Manejar eventos de forma programática (práctica moderna)
    validarButton.addEventListener('click', validarCedula);
    
    // Permitir validar también al presionar Enter en el input
    cedulaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validarCedula();
        }
    });

    // Limitar el input a solo números mientras se escribe (Mejora de UX)
    cedulaInput.addEventListener('input', function (e) {
        // Reemplazar cualquier caracter que NO sea un dígito con una cadena vacía
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });

    /**
     * Función principal para validar la Cédula Dominicana
     */
    function validarCedula() {
        let cedula = cedulaInput.value.trim();

        // 1. Limpiar el resultado y poner un estado de "cargando"
        resultadoDiv.className = "resultado-box";
        resultadoDiv.innerHTML = '<span>⏳</span> Verificando...';
        resultadoDiv.classList.add("loading");
        
        // Quitar guiones y espacios
        cedula = cedula.replace(/[-\s]/g, "");

        // 2. Validación Inicial de Formato
        if (!/^\d{11}$/.test(cedula)) {
            // Un pequeño retraso para que el usuario vea el mensaje de "Verificando..."
            setTimeout(() => {
                resultadoDiv.classList.remove("loading");
                resultadoDiv.classList.add("incorrecto");
                resultadoDiv.innerHTML = "<span>❌</span> La cédula debe tener **11 dígitos numéricos**.";
                cedulaInput.focus();
            }, 500);
            return;
        }

        // 3. Simulación de Proceso (UX) y Lógica de Módulo 10
        setTimeout(() => {
            let suma = 0;
            // Multiplicadores para los primeros 10 dígitos (1, 2, 1, 2, ...)
            const multiplicadores = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2];

            for (let i = 0; i < 10; i++) {
                let digito = parseInt(cedula[i]);
                let producto = digito * multiplicadores[i];
                
                // Sumar los dígitos del producto si es > 9
                if (producto > 9) {
                    // La suma de los dígitos es equivalente a (producto % 10) + Math.floor(producto / 10)
                    producto = (producto % 10) + Math.floor(producto / 10);
                }
                suma += producto;
            }

            // 4. Cálculo del Dígito Verificador
            const resto = suma % 10;
            const digitoVerificadorEsperado = resto === 0 ? 0 : 10 - resto;
            const ultimoDigitoReal = parseInt(cedula[10]);

            // 5. Presentación Final del Resultado
            resultadoDiv.classList.remove("loading");

            if (digitoVerificadorEsperado === ultimoDigitoReal) {
                resultadoDiv.classList.add("correcto");
                resultadoDiv.innerHTML = `
                    <span>✅</span>
                    <strong>CÉDULA VÁLIDA:</strong> El dígito verificador (**${ultimoDigitoReal}**) es correcto.
                `;
            } else {
                resultadoDiv.classList.add("incorrecto");
                resultadoDiv.innerHTML = `
                    <span>❌</span>
                    <strong>CÉDULA INVÁLIDA:</strong> El dígito correcto debería ser **${digitoVerificadorEsperado}**.
                `;
            }
        }, 800); // 800ms para el proceso de validación simulado
    }
});