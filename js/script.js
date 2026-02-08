// Seleccionamos el input donde se mostrará todo
const pantalla = document.querySelector('.mostrar_resultado input');
// Seleccionamos el contenedor de los botones
const contenedor = document.querySelector('.contenetor');

let operacionNueva = false;

contenedor.addEventListener('click', (e) => {
    // Verificamos que lo que se clickeó sea un botón
    if (e.target.tagName === 'BUTTON') {
        const valorBoton = e.target.innerText;

        if (valorBoton === '=') {
            // Caso: Resultado
            try {
                // eval() procesa la cadena de texto como una operación matemática
                pantalla.value = eval(pantalla.value);
                operacionNueva = true; // Marcamos que lo que hay ahora es un resultado
            } catch (error) {
                pantalla.value = "Error";
                operacionNueva = true;
            }
        } else {
            // Caso: Números y operadores
            // Si acabamos de dar un resultado y presionas un número, limpiamos la pantalla
            if (operacionNueva) {
                pantalla.value = "";
                operacionNueva = false;
            }
            pantalla.value += valorBoton;
        }
    }
});