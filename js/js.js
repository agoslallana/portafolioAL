const title = document.getElementById('heroTitle');
const text = title.textContent;
title.textContent = ''; // limpiamos el texto para ir escribiendo letra por letra

let index = 0;
const speed = 150; // velocidad en ms por letra, mayor = más lenta

function typeWriter() {
    if(index < text.length) {
        title.textContent += text.charAt(index);
        index++;
        setTimeout(typeWriter, speed);
    }
}

typeWriter();



// Tomamos todos los elementos dentro del body, menos los scripts
const allElements = document.querySelectorAll('body *:not(script)');

allElements.forEach(el => {
    el.setAttribute('data-fade', ''); // agregamos atributo para fade
});

// Configuración del Intersection Observer
const appearOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // se ejecuta solo 1 vez
        }
    });
}, appearOptions);

// Aplicamos observer a todos los elementos
const faders = document.querySelectorAll('[data-fade]');
faders.forEach(fader => {
    appearOnScroll.observe(fader);
});


document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            this.classList.add('downloading');
            
            setTimeout(() => {
                this.classList.remove('downloading');
                this.classList.add('downloaded');
            }, 1000);
            
            setTimeout(() => {
                this.classList.remove('downloaded');
            }, 4000);
        });
    });
});

// JavaScript corregido para modal de certificados
document.addEventListener('DOMContentLoaded', function() {
    
    let scrollPosition = 0; // Variable para guardar la posición del scroll
    
    // Función para abrir el modal
    function openCertificateModal(imageSrc) {
        const modal = document.getElementById('certificateModal');
        const certificateImage = document.getElementById('certificateImage');
        const loadingIndicator = modal.querySelector('.certificate-loading');
        
        if (modal && certificateImage) {
            // GUARDAR posición actual del scroll
            scrollPosition = window.pageYOffset || document.documentElement.scrollTop;
            
            // Aplicar la posición como variable CSS para mantener la posición visual
            document.documentElement.style.setProperty('--scroll-position', `-${scrollPosition}px`);
            
            // Mostrar indicador de carga
            if (loadingIndicator) {
                loadingIndicator.classList.add('show');
            }
            
            // Configurar imagen
            certificateImage.onload = function() {
                // Ocultar indicador de carga cuando la imagen cargue
                if (loadingIndicator) {
                    loadingIndicator.classList.remove('show');
                }
            };
            
            certificateImage.onerror = function() {
                // Manejar error de carga
                console.error('Error cargando certificado:', imageSrc);
                if (loadingIndicator) {
                    loadingIndicator.textContent = 'Error cargando certificado';
                    setTimeout(() => {
                        loadingIndicator.classList.remove('show');
                    }, 2000);
                }
            };
            
            certificateImage.src = imageSrc;
            
            // Activar modal
            document.body.classList.add('modal-open');
            modal.classList.add('show');
            
            // Enfocar el modal para accesibilidad
            modal.setAttribute('tabindex', '-1');
            modal.focus();
        }
    }
    
    // Función para cerrar el modal
    function closeCertificateModal() {
        const modal = document.getElementById('certificateModal');
        const loadingIndicator = modal?.querySelector('.certificate-loading');
        
        if (modal) {
            // Remover clases
            modal.classList.remove('show');
            
            // Usar setTimeout para esperar la transición antes de restaurar scroll
            setTimeout(() => {
                document.body.classList.remove('modal-open');
                
                // RESTAURAR posición del scroll
                document.documentElement.style.removeProperty('--scroll-position');
                window.scrollTo(0, scrollPosition);
            }, 100);
            
            // Ocultar indicador de carga si está visible
            if (loadingIndicator) {
                loadingIndicator.classList.remove('show');
                loadingIndicator.textContent = 'Cargando certificado...';
            }
        }
    }
    
    // Event listeners para los botones "Ver Certificado"
    const viewButtons = document.querySelectorAll('.view-certificate-btn');
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const imageSrc = this.getAttribute('data-certificate');
            if (imageSrc) {
                openCertificateModal(imageSrc);
            } else {
                console.error('No se encontró data-certificate en el botón');
            }
        });
    });
    
    // Event listener para cerrar modal con la X
    const closeButton = document.getElementById('closeModal');
    if (closeButton) {
        closeButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeCertificateModal();
        });
    }
    
    // Cerrar modal al hacer clic en el fondo (no en la imagen)
    const modal = document.getElementById('certificateModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            // Solo cerrar si se hace clic en el fondo del modal, no en la imagen
            if (e.target === this) {
                closeCertificateModal();
            }
        });
        
        // Evitar que clics en la imagen cierren el modal
        const certificateImage = document.getElementById('certificateImage');
        if (certificateImage) {
            certificateImage.addEventListener('click', function(e) {
                e.stopPropagation();
            });
        }
    }
    
    // Cerrar modal con la tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.body.classList.contains('modal-open')) {
            closeCertificateModal();
        }
    });
    
    // Manejar cambio de orientación en móviles
    window.addEventListener('orientationchange', function() {
        if (document.body.classList.contains('modal-open')) {
            setTimeout(() => {
                // Recentrar el modal después del cambio de orientación
                const modal = document.getElementById('certificateModal');
                if (modal && modal.classList.contains('show')) {
                    modal.style.display = 'none';
                    setTimeout(() => {
                        modal.style.display = 'flex';
                    }, 50);
                }
            }, 300);
        }
    });
    
    // Prevenir zoom accidental en móviles al hacer doble tap
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Mejorar rendimiento en dispositivos móviles
    if ('ontouchstart' in window) {
        // Añadir clase para móviles si es necesario
        document.body.classList.add('touch-device');
    }
});

// Función adicional para crear indicador de carga dinámicamente si no existe
function ensureLoadingIndicator() {
    const modal = document.getElementById('certificateModal');
    if (modal && !modal.querySelector('.certificate-loading')) {
        const loading = document.createElement('div');
        loading.className = 'certificate-loading';
        loading.textContent = 'Cargando certificado...';
        modal.appendChild(loading);
    }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', ensureLoadingIndicator);