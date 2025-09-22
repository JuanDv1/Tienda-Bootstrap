
function validarCampoObligatorio(campo, errorElement, mensaje) {
    if (campo.value.trim() === '') {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarLongitud(campo, errorElement, min, max, mensaje) {
    if (campo.value.length < min || campo.value.length > max) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarCorreo(campo, errorElement, mensaje) {
    const correoRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!correoRegex.test(campo.value)) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function validarGenero(genero, errorElement, mensaje) {
    let seleccionado = false;
    for (let i = 0; i < genero.length; i++) {
        if (genero[i].checked) {
            seleccionado = true;
            break;
        }
    }

    if (!seleccionado) {
        errorElement.textContent = mensaje;
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function mostrarMensajeExito() {
    Toastify({
        text: "✅ ¡Sugerencia enviada exitosamente!",
        duration: 3000,           
        gravity: "top",           
        position: "right",         
        style: {
            background: "rgba(1, 170, 162, 0.9)",  
            color: "#fff",  
            borderRadius: "12px",                   
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", 
            padding: "12px 20px"                   
        },
        stopOnFocus: true, // No desaparecer al pasar el mouse
    }).showToast();
}

function mostrarMensajeError() {
    Toastify({
        text: "❌ Por favor, complete correctamente el formulario de sugerencia.",
        duration: 4000,        
        gravity: "top",             
        position: "right",          
        style: {
            background: "rgba(220, 53, 69, 0.9)",  
            color: "#fff",                          
            borderRadius: "12px",                   
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)", 
            padding: "12px 20px"                   
        },
        stopOnFocus: true,
    }).showToast();
}

// Función principal que valida todo el formulario
function validarFormulario() {

    const inputNombreProducto = document.getElementById('nombre-producto');
    const inputCategoria = document.getElementById('categoria');
    const inputDescripcion = document.getElementById('descripcion');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputPrioridad = document.getElementsByName('prioridad');

    const labelErrorNombreProducto = document.getElementById('errorNombreProducto');
    const labelErrorCategoria = document.getElementById('errorCategoria');
    const labelErrorDescripcion = document.getElementById('errorDescripcion');
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorPrioridad = document.getElementById('errorPrioridad');

    const nombreProductoValido = validarCampoObligatorio(inputNombreProducto, labelErrorNombreProducto, "El nombre del producto es obligatorio");
    const categoriaValida = validarCampoObligatorio(inputCategoria, labelErrorCategoria, "La categoría es obligatoria");
    const descripcionValida = validarLongitud(inputDescripcion, labelErrorDescripcion, 10, 500, 'La descripción debe tener entre 10 y 500 caracteres');
    const correoValido = validarCorreo(inputCorreoElectronico, labelErrorCorreo, 'Ingrese un correo electrónico válido');
    const prioridadValida = validarGenero(inputPrioridad, labelErrorPrioridad, 'Seleccione la prioridad del producto');

    // Si todas las validaciones son correctas, se devuelve true y se puede enviar el formulario al servidor
    if (nombreProductoValido && categoriaValida && descripcionValida && correoValido && prioridadValida) {
        mostrarMensajeExito(); 
        const formulario = document.getElementById('formularioContacto'); 
        formulario.scrollIntoView({ behavior: "smooth", block: "start" });  
        formulario.classList.add("was-validated");      
        setTimeout(() => {
            formulario.reset();
        }, 2000);
        return false; // Evita el envío del formulario
    } else {
        mostrarMensajeError();
        return false; // Bloquea el envío del formulario
    }
}

function validarCamposAlCambiarFoco()
{
    const inputNombreProducto = document.getElementById('nombre-producto');
    const inputCategoria = document.getElementById('categoria');
    const inputDescripcion = document.getElementById('descripcion');
    const inputCorreoElectronico = document.getElementById('correo-electronico');
    const inputPrioridad = document.getElementsByName('prioridad');

    const labelErrorNombreProducto = document.getElementById('errorNombreProducto');
    const labelErrorCategoria = document.getElementById('errorCategoria');
    const labelErrorDescripcion = document.getElementById('errorDescripcion');
    const labelErrorCorreo = document.getElementById('errorCorreo');
    const labelErrorPrioridad = document.getElementById('errorPrioridad');

    inputNombreProducto.addEventListener('blur', () => validarCampoObligatorio(
        inputNombreProducto,
        labelErrorNombreProducto,
        "El nombre del producto es obligatorio"));
        
    inputCategoria.addEventListener('blur', () => validarCampoObligatorio(inputCategoria, labelErrorCategoria, 'La categoría es obligatoria.'));
    inputDescripcion.addEventListener('blur', () => validarLongitud(inputDescripcion, labelErrorDescripcion, 10, 500, 'La descripción debe tener entre 10 y 500 caracteres.'));
    inputCorreoElectronico.addEventListener('blur', () => validarCorreo(inputCorreoElectronico, labelErrorCorreo, 'Ingrese un correo electrónico válido'));
    Array.from(inputPrioridad).forEach(input => input.addEventListener('blur', () => validarGenero(inputPrioridad, labelErrorPrioridad, 'Seleccione la prioridad del producto')));
}

document.addEventListener('DOMContentLoaded', validarCamposAlCambiarFoco);

