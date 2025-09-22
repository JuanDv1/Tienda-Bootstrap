// Función para filtrar productos por categoría
function filtrarPorCategoria(categoria) {
    const productos = document.querySelectorAll('.producto-item');
    
    productos.forEach(producto => {
        const categoriaProducto = producto.getAttribute('data-categoria');
        
        if (categoria === 'todos' || categoriaProducto === categoria) {
            producto.style.display = 'block';
            // Agregar animación de aparición
            producto.style.animation = 'fadeIn 0.3s ease-in';
        } else {
            producto.style.display = 'none';
        }
    });
    
    // Actualizar estado activo de las categorías
    actualizarCategoriaActiva(categoria);
}

// Función para actualizar la categoría activa visualmente
function actualizarCategoriaActiva(categoriaSeleccionada) {
    const categorias = document.querySelectorAll('.categoria-item');
    
    categorias.forEach(categoria => {
        categoria.classList.remove('active');
        const categoriaValue = categoria.getAttribute('data-categoria');
        
        if (categoriaValue === categoriaSeleccionada) {
            categoria.classList.add('active');
        }
    });
}

// Función para inicializar los eventos de filtrado
function inicializarFiltros() {
    const categorias = document.querySelectorAll('.categoria-item');
    
    categorias.forEach(categoria => {
        categoria.addEventListener('click', function() {
            const categoriaSeleccionada = this.getAttribute('data-categoria');
            filtrarPorCategoria(categoriaSeleccionada);
        });
    });
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    inicializarFiltros();
    // Mostrar todos los productos al cargar
    filtrarPorCategoria('todos');
});

// Animación CSS para aparecer
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .categoria-item {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .categoria-item.active {
        background-color: #01aaa2 !important;
        color: white !important;
        font-weight: bold;
    }
    
    .categoria-item:hover {
        background-color: #f0fffe;
        color: #226e6a;
    }
    
    .categoria-item.active:hover {
        background-color: #226e6a !important;
        color: white !important;
    }
`;
document.head.appendChild(style);