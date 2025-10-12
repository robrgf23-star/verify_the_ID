// Aseguramos que el script se ejecute solo cuando el DOM esté completamente cargado.
document.addEventListener('DOMContentLoaded', () => {
    // Referencias a los elementos del DOM
    const cedulaInput = document.getElementById("cedula");
    // Asumiendo que el botón tiene el ID 'validar-btn' como en las últimas revisiones
    const validarButton = document.getElementById("validar-btn"); 
    const resultadoDiv = document.getElementById("resultado");

    // 🔑 MEJORA: Manejar eventos de forma programática
    validarButton.addEventListener('click', validarCedula);
    
    // Permitir validar también al presionar Enter en el input
    cedulaInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            validarCedula();
        }
    });

    // 🔑 MEJORA: Restricción de solo números en el input para mejor UX
    cedulaInput.addEventListener('input', function (e) {
        // Reemplazar cualquier caracter que NO sea un dígito con una cadena vacía
        e.target.value = e.target.value.replace(/[^0-9]/g, '');
    });

    /**
     * Función principal para validar la Cédula Dominicana usando el Módulo 10.
     */
    function validarCedula() {
        let cedula = cedulaInput.value.trim();

        // 1. Limpiar el resultado y poner un estado de "cargando" para UX
        resultadoDiv.className = "resultado-box";
        resultadoDiv.innerHTML = '<span>⏳</span> Verificando...';
        resultadoDiv.classList.add("loading");
        
        // Quitar guiones y espacios (por si acaso)
        cedula = cedula.replace(/[-\s]/g, "");

        // 2. Validación Inicial de Formato (debe tener 11 dígitos)
        if (!/^\d{11}$/.test(cedula)) {
            // Retraso para mostrar el estado de "Verificando..." brevemente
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
            // 🔑 CORRECCIÓN/RESTAURACIÓN de la lógica: Multiplicadores [1, 2, 1, 2...]
            const multiplicadores = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2];

            for (let i = 0; i < 10; i++) {
                let digito = parseInt(cedula[i]);
                let producto = digito * multiplicadores[i];
                
                // Aplicar la regla: si el producto es > 9, sumar sus dígitos (ej: 14 -> 1+4=5)
                if (producto > 9) {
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
        }, 800); // Duración de la simulación del proceso
    }
});