// --- Header Scroll & Progress Bar ---
const header = document.getElementById('header');
const progressBar = document.querySelector('.scroll-progress');

window.addEventListener('scroll', () => {
    // Header effect
    if (window.scrollY > 80) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    if (progressBar) progressBar.style.width = scrolled + "%";
});

// --- Reveal Animations (Intersection Observer) ---
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            
            // Staggered children if the element has children with 'reveal'
            const children = entry.target.querySelectorAll('.reveal-child');
            children.forEach((child, index) => {
                child.style.transitionDelay = `${index * 0.15}s`;
                child.classList.add('active');
            });
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// --- Simple Active Nav Link ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// --- Smooth Scroll for all anchors ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// --- Dynamic Gallery Loading ---
const galleryGrid = document.getElementById('gallery-grid');
if (galleryGrid) {
    // Carrega 33 arquivos (fotos e vídeos) da pasta /galeria
    for (let i = 1; i <= 33; i++) {
        const paddedIndex = i.toString().padStart(2, '0');
        const item = document.createElement('div');
        item.className = 'gallery-item reveal';
        
        // Tenta carregar como imagem, se falhar tenta como vídeo
        item.innerHTML = `
            <img src="galeria/lcarpark-estetica-automotiva-${paddedIndex}.jpeg" 
                 alt="Resultado LCarPark ${i}" 
                 onerror="this.style.display='none'; this.nextElementSibling.style.display='block'; this.nextElementSibling.src='galeria/lcarpark-estetica-automotiva-${paddedIndex}.mp4'">
            <video src="" style="display:none; width:100%; height:100%; object-fit:cover;" muted loop onmouseover="this.play()" onmouseout="this.pause()"></video>
        `;
        galleryGrid.appendChild(item);
        
        // Importante: registrar o novo elemento no sistema de animação
        if (typeof observer !== 'undefined') {
            observer.observe(item);
        }
    }
}

// --- FAQ Accordion ---
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close all others
        faqItems.forEach(i => i.classList.remove('active'));
        // Toggle current
        if (!isOpen) {
            item.classList.add('active');
        }
    });
});
