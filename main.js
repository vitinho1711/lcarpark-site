// --- Sidenav Hamburger Toggle (Mobile) ---
const sidebarToggle = document.getElementById('sidebarToggle');
const sidenav = document.getElementById('sidenav');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
    sidenav.classList.add('open');
    sidebarToggle.classList.add('open');
    sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    sidenav.classList.remove('open');
    sidebarToggle.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        sidenav.classList.contains('open') ? closeSidebar() : openSidebar();
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', closeSidebar);
}

// Fecha sidebar ao clicar em um link (mobile)
document.querySelectorAll('.sidenav-item').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) closeSidebar();
    });
});

// --- Active Sidenav Link on Scroll ---
const sections = document.querySelectorAll('section[id]');
const sidenavItems = document.querySelectorAll('.sidenav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    sidenavItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === current) {
            item.classList.add('active');
        }
    });

    // Progress bar
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    const progressBar = document.querySelector('.scroll-progress');
    if (progressBar) progressBar.style.width = scrolled + '%';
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

// --- Dynamic Gallery Loading with Categories ---
const galleryGrid = document.getElementById('gallery-grid');

// Mapeamento de categorias por arquivo (1-27 = fotos, 28-33 = vídeos)
const galleryCategories = {
    1: 'polimento', 2: 'polimento', 3: 'polimento',
    4: 'higienizacao', 5: 'higienizacao', 6: 'higienizacao',
    7: 'vitrificacao', 8: 'vitrificacao', 9: 'vitrificacao',
    10: 'motor', 11: 'motor', 12: 'motor',
    13: 'polimento', 14: 'polimento', 15: 'polimento',
    16: 'higienizacao', 17: 'higienizacao', 18: 'higienizacao',
    19: 'vitrificacao', 20: 'vitrificacao', 21: 'vitrificacao',
    22: 'motor', 23: 'motor', 24: 'motor',
    25: 'polimento', 26: 'higienizacao', 27: 'vitrificacao',
    28: 'video', 29: 'video', 30: 'video',
    31: 'video', 32: 'video', 33: 'video'
};

if (galleryGrid) {
    for (let i = 1; i <= 33; i++) {
        const paddedIndex = i.toString().padStart(2, '0');
        const category = galleryCategories[i] || 'polimento';
        const isVideo = i >= 28;

        const item = document.createElement('div');
        item.className = 'gallery-item reveal';
        item.dataset.category = category;

        if (isVideo) {
            item.innerHTML = `
                <video src="galeria/lcarpark-estetica-automotiva-${paddedIndex}.mp4"
                       muted loop playsinline
                       onmouseover="this.play()" onmouseout="this.pause(); this.currentTime=0;">
                </video>
                <div class="item-overlay">
                    <span style="color:#fff; font-size:0.75rem; font-weight:700; background:rgba(255,0,0,0.8); padding:4px 10px; border-radius:20px;">
                        <i class="fas fa-play" style="margin-right:5px;"></i>Vídeo
                    </span>
                </div>
            `;
        } else {
            item.innerHTML = `
                <img src="galeria/lcarpark-estetica-automotiva-${paddedIndex}.jpeg"
                     alt="Resultado LCarPark ${i}"
                     loading="lazy">
                <div class="item-overlay"></div>
            `;
        }

        galleryGrid.appendChild(item);
        if (typeof observer !== 'undefined') observer.observe(item);
    }

    // --- Filtro por Categoria ---
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(cat => {
        cat.addEventListener('click', () => {
            // Atualiza item ativo na sidebar
            categoryItems.forEach(c => c.classList.remove('active'));
            cat.classList.add('active');

            const filter = cat.dataset.filter;
            const allItems = galleryGrid.querySelectorAll('.gallery-item');

            allItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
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
