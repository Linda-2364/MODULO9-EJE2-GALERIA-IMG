// Datos de las imágenes
const images = [
    {
        id: 1,
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
        title: 'Montañas al Amanecer',
        category: 'naturaleza',
        description: 'Hermoso paisaje montañoso al amanecer con colores vibrantes'
    },
    {
        id: 2,
        url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
        title: 'Ciudad Moderna',
        category: 'ciudad',
        description: 'Rascacielos en una gran ciudad con arquitectura contemporánea'
    },
    {
        id: 3,
        url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        title: 'Tecnología Digital',
        category: 'tecnologia',
        description: 'Circuitos y tecnología moderna en alta definición'
    },
    {
        id: 4,
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800',
        title: 'Retrato Profesional',
        category: 'personas',
        description: 'Fotografía de retrato profesional con iluminación perfecta'
    },
    {
        id: 5,
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
        title: 'Bosque Mágico',
        category: 'naturaleza',
        description: 'Sendero en un bosque encantado con luz natural'
    },
    {
        id: 6,
        url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
        title: 'Skyline Nocturno',
        category: 'ciudad',
        description: 'Ciudad iluminada de noche con rascacielos brillantes'
    },
    {
        id: 7,
        url: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800',
        title: 'Gadgets Modernos',
        category: 'tecnologia',
        description: 'Dispositivos tecnológicos de última generación'
    },
    {
        id: 8,
        url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
        title: 'Equipo de Trabajo',
        category: 'personas',
        description: 'Grupo de personas trabajando en colaboración'
    }
];

// Variables globales
let currentFilter = 'all';
let currentView = 'grid';
let currentLightboxIndex = 0;
let filteredImages = [...images];

// Elementos del DOM
const gallery = document.getElementById('gallery');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const viewBtns = document.querySelectorAll('.view-btn');
const imageCount = document.getElementById('imageCount');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxCategory = document.getElementById('lightboxCategory');
const lightboxDescription = document.getElementById('lightboxDescription');
const currentImageIndex = document.getElementById('currentImageIndex');
const totalImages = document.getElementById('totalImages');
const emptyState = document.getElementById('emptyState');
const clearSearchBtn = document.getElementById('clearSearch');

/**
 * Renderizar galería
 */
function renderGallery(imagesToRender = images) {
    // Limpiar galería
    gallery.innerHTML = '';
    
    // Mostrar estado vacío si no hay imágenes
    if (imagesToRender.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    // Crear elementos para cada imagen
    imagesToRender.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.dataset.id = image.id;
        item.dataset.index = index;
        item.dataset.category = image.category;
        
        item.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <div class="gallery-info">
                <span class="gallery-category">${getCategoryName(image.category)}</span>
                <h3>${image.title}</h3>
                <p class="gallery-description">${image.description}</p>
            </div>
        `;
        
        // Event listener para abrir lightbox
        item.addEventListener('click', () => openLightbox(index));
        
        gallery.appendChild(item);
    });
    
    // Actualizar contador
    imageCount.textContent = imagesToRender.length;
    totalImages.textContent = imagesToRender.length;
}

/**
 * Obtener nombre de categoría amigable
 */
function getCategoryName(category) {
    const categories = {
        'naturaleza': 'Naturaleza',
        'ciudad': 'Ciudad',
        'tecnologia': 'Tecnología',
        'personas': 'Personas'
    };
    return categories[category] || category;
}

/**
 * Filtrar por categoría
 */
function filterByCategory(category) {
    currentFilter = category;
    applyFilters();
}

/**
 * Buscar imágenes
 */
function searchImages(query) {
    applyFilters(query);
}

/**
 * Aplicar todos los filtros
 */
function applyFilters(searchQuery = '') {
    filteredImages = images.filter(image => {
        const matchesCategory = currentFilter === 'all' || image.category === currentFilter;
        const matchesSearch = searchQuery === '' || 
            image.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            image.description.toLowerCase().includes(searchQuery.toLowerCase());
        
        return matchesCategory && matchesSearch;
    });
    
    renderGallery(filteredImages);
    
    // Actualizar contador de imágenes
    imageCount.textContent = filteredImages.length;
    totalImages.textContent = filteredImages.length;
}

/**
 * Cambiar vista (grid/list)
 */
function changeView(view) {
    currentView = view;
    
    if (view === 'list') {
        gallery.classList.add('list-view');
    } else {
        gallery.classList.remove('list-view');
    }
}

/**
 * Abrir lightbox
 */
function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevenir scroll
}

/**
 * Cerrar lightbox
 */
function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restaurar scroll
}

/**
 * Actualizar contenido del lightbox
 */
function updateLightbox() {
    const image = filteredImages[currentLightboxIndex];
    
    // Mostrar loader mientras carga
    lightboxImg.style.opacity = '0';
    
    setTimeout(() => {
        lightboxImg.src = image.url;
        lightboxImg.alt = image.title;
        lightboxTitle.textContent = image.title;
        lightboxCategory.textContent = getCategoryName(image.category);
        lightboxDescription.textContent = image.description;
        currentImageIndex.textContent = currentLightboxIndex + 1;
        
        // Cuando la imagen cargue, mostrar con animación
        lightboxImg.onload = () => {
            lightboxImg.style.opacity = '1';
        };
    }, 300);
}

/**
 * Navegación en lightbox
 */
function nextImage() {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
    updateLightbox();
}

function prevImage() {
    currentLightboxIndex = (currentLightboxIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

/**
 * Descargar imagen actual
 */
function downloadImage() {
    const image = filteredImages[currentLightboxIndex];
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

/**
 * Compartir imagen
 */
function shareImage() {
    const image = filteredImages[currentLightboxIndex];
    if (navigator.share) {
        navigator.share({
            title: image.title,
            text: image.description,
            url: image.url
        });
    } else {
        // Fallback para navegadores que no soportan Web Share API
        alert('Comparte esta imagen: ' + image.title + '\n' + image.url);
    }
}

// Event listeners
searchInput.addEventListener('input', (e) => {
    searchImages(e.target.value);
});

clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    searchImages('');
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterByCategory(btn.dataset.filter);
    });
});

viewBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        viewBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        changeView(btn.dataset.view);
    });
});

// Lightbox controls
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-next').addEventListener('click', nextImage);
document.querySelector('.lightbox-prev').addEventListener('click', prevImage);

// Botones de acción en lightbox
document.getElementById('downloadBtn').addEventListener('click', downloadImage);
document.getElementById('shareBtn').addEventListener('click', shareImage);

// Cerrar lightbox al hacer clic fuera
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Navegación con teclado en lightbox
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
});

// Inicializar
renderGallery();

// Efecto de carga inicial
window.addEventListener('DOMContentLoaded', () => {
    // Enfocar en el campo de búsqueda
    setTimeout(() => {
        searchInput.focus();
    }, 500);
    
    // Mostrar animación de entrada
    document.querySelectorAll('.gallery-item').forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});