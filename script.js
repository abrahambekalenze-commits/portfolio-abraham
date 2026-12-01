const NOM_AFFICHE = 'NZE BEKALE Abraham';

const portfolioLogo = document.querySelector('.nav-logo');
if (portfolioLogo) {
    portfolioLogo.style.cursor = 'pointer';
    portfolioLogo.addEventListener('click', function () {
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.1 },
                colors: ['#0071e3', '#00d4ff', '#ff3b30', '#ffcc00', '#34c759']
            });
        }

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}


function initSynapseBackground() {
    const canvas = document.getElementById('synapseCanvas');
    if (!canvas) return;

    const reduceMotion = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
        canvas.style.display = 'none';
        return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    let animationFrameId;
    let lastFrameTime = 0;

    function isMobileViewport() {
        return globalThis.innerWidth <= 768;
    }

    function getNodeCount() {
        return isMobileViewport() ? 40 : 72;
    }

    function getLinkDistance() {
        return isMobileViewport() ? 110 : 160;
    }

    function createNodes() {
        const count = getNodeCount();
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            radius: Math.random() * 1.8 + 0.6
        }));
    }

    function resizeCanvas() {
        const dpr = globalThis.devicePixelRatio || 1;
        width = globalThis.innerWidth;
        height = globalThis.innerHeight;

        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createNodes();
    }

    function draw(timestamp) {
        if (timestamp - lastFrameTime < 33) {
            animationFrameId = globalThis.requestAnimationFrame(draw);
            return;
        }
        lastFrameTime = timestamp;

        const isDark = document.documentElement.dataset.theme === 'dark';
        const nodeColor = isDark ? 'rgba(120, 185, 255, 0.55)' : 'rgba(0, 113, 227, 0.45)';
        const linkBaseColor = isDark ? '120, 185, 255' : '0, 113, 227';
        const maxDistance = getLinkDistance();

        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < nodes.length; i += 1) {
            const node = nodes[i];

            node.x += node.vx;
            node.y += node.vy;

            if (node.x <= 0 || node.x >= width) node.vx *= -1;
            if (node.y <= 0 || node.y >= height) node.vy *= -1;

            ctx.beginPath();
            ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
            ctx.fillStyle = nodeColor;
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j += 1) {
                const other = nodes[j];
                const dx = node.x - other.x;
                const dy = node.y - other.y;
                const distance = Math.hypot(dx, dy);

                if (distance < maxDistance) {
                    const alpha = ((maxDistance - distance) / maxDistance) ** 2 * 0.35;
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.strokeStyle = `rgba(${linkBaseColor}, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        animationFrameId = globalThis.requestAnimationFrame(draw);
    }

    resizeCanvas();
    animationFrameId = globalThis.requestAnimationFrame(draw);
    globalThis.addEventListener('resize', resizeCanvas);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            globalThis.cancelAnimationFrame(animationFrameId);
            return;
        }

        animationFrameId = globalThis.requestAnimationFrame(draw);
    });
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const reduceMotion = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
            target.scrollIntoView({
                behavior: reduceMotion ? 'auto' : 'smooth',
                block: 'start'
            });
        }
    });
});


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);


document.addEventListener('DOMContentLoaded', () => {
    initSynapseBackground();

    const reduceMotion = globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = globalThis.innerWidth <= 768;
    const disableHeavyMotion = reduceMotion;
    const disableParallax = reduceMotion || isMobileViewport;

    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNavMenu = document.getElementById('mobileNavMenu');
    const mobileNavOverlay = document.getElementById('mobileNavOverlay');
    const backToTopContainer = document.getElementById('backToTopContainer');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const backToTopMenu = document.getElementById('backToTopMenu');

    function setMobileMenuState(isOpen) {
        document.body.classList.toggle('mobile-nav-open', isOpen);
        if (mobileMenuToggle) {
            mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
        }
    }

    if (mobileMenuToggle && mobileNavMenu && mobileNavOverlay) {
        const closeOnOutsideInteraction = (event) => {
            if (!document.body.classList.contains('mobile-nav-open')) {
                return;
            }

            const target = event.target;
            if (!(target instanceof Element)) {
                return;
            }

            if (mobileNavMenu.contains(target) || mobileMenuToggle.contains(target)) {
                return;
            }

            setMobileMenuState(false);
        };

        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = document.body.classList.contains('mobile-nav-open');
            setMobileMenuState(!isOpen);
        });

        document.addEventListener('pointerdown', closeOnOutsideInteraction);
        document.addEventListener('click', closeOnOutsideInteraction, true);
        document.addEventListener('touchstart', closeOnOutsideInteraction, { passive: true });

        mobileNavOverlay.addEventListener('click', () => {
            setMobileMenuState(false);
        });

        mobileNavMenu.querySelectorAll('a, button').forEach(item => {
            item.addEventListener('click', () => {
                setMobileMenuState(false);
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                setMobileMenuState(false);
            }
        });

        globalThis.addEventListener('resize', () => {
            if (globalThis.innerWidth > 768) {
                setMobileMenuState(false);
            }
        });
    }

    if (backToTopBtn && backToTopContainer && backToTopMenu) {
        const closeQuickNavMenu = () => {
            backToTopContainer.classList.remove('open');
            backToTopBtn.setAttribute('aria-expanded', 'false');
            backToTopMenu.setAttribute('aria-hidden', 'true');
        };

        const toggleQuickNavMenu = () => {
            const willOpen = !backToTopContainer.classList.contains('open');
            backToTopContainer.classList.toggle('open', willOpen);
            backToTopBtn.setAttribute('aria-expanded', String(willOpen));
            backToTopMenu.setAttribute('aria-hidden', String(!willOpen));
        };

        const scrollToSection = (sectionId) => {
            const targetSection = document.getElementById(sectionId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
            }

            if (sectionId === 'home') {
                globalThis.scrollTo({ top: 0, behavior: 'smooth' });
            }
        };

        const toggleBackToTop = () => {
            const isVisible = globalThis.scrollY > 320;
            backToTopContainer.classList.toggle('show', isVisible);
            if (!isVisible) {
                closeQuickNavMenu();
            }
        };

        toggleBackToTop();
        globalThis.addEventListener('scroll', toggleBackToTop, { passive: true });

        backToTopBtn.addEventListener('click', (event) => {
            event.preventDefault();
            toggleQuickNavMenu();
        });

        backToTopMenu.querySelectorAll('.back-to-top-option').forEach((menuOption) => {
            menuOption.addEventListener('click', () => {
                const targetSectionId = menuOption.dataset.target || 'home';
                scrollToSection(targetSectionId);
                closeQuickNavMenu();
            });
        });

        document.addEventListener('pointerdown', (event) => {
            if (!backToTopContainer.classList.contains('open')) {
                return;
            }

            const target = event.target;
            if (target instanceof Element && !backToTopContainer.contains(target)) {
                closeQuickNavMenu();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeQuickNavMenu();
            }
        });
    }


    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        typingText.textContent = NOM_AFFICHE;
        typingText.style.opacity = '0';

        setTimeout(() => {
            typingText.style.opacity = '1';
            typingText.style.transform = 'translateX(0)';
        }, 800);
    }


    const animateElements = document.querySelectorAll('.competence-groupe, .project-card, .contact-card, .about-text, .cert-card');

    animateElements.forEach(el => {
        if (disableHeavyMotion) {
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.transition = 'none';
        } else {
            el.style.opacity = '0';
            el.style.transform = isMobileViewport ? 'translateY(16px)' : 'translateY(30px)';
            el.style.transition = isMobileViewport
                ? 'all 0.45s cubic-bezier(0.4, 0, 0.2, 1)'
                : 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(el);
        }
    });


    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const navbar = document.querySelector('.navbar');

    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem('theme') || 'light';
    } catch (e) {
        savedTheme = 'light';
    }
    htmlElement.dataset.theme = savedTheme;

    function updateNavbarBackground() {
        const isDark = htmlElement.dataset.theme === 'dark';
        const currentScroll = window.pageYOffset;

        if (navbar) {
            if (currentScroll <= 0) {
                navbar.style.background = isDark ? 'rgba(0, 0, 0, 0.8)' : 'rgba(255, 255, 255, 0.8)';
            } else {
                navbar.style.background = isDark ? 'rgba(0, 0, 0, 0.95)' : 'rgba(255, 255, 255, 0.95)';
            }
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = htmlElement.dataset.theme;
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';

            htmlElement.dataset.theme = newTheme;
            try {
                localStorage.setItem('theme', newTheme);
            } catch (e) {
                
            }
            updateNavbarBackground();
        });
    }

    updateNavbarBackground();

    const hero = document.querySelector('.hero-content');

    function updateParallax() {
        if (!hero || disableParallax) {
            if (hero && disableParallax) {
                hero.style.transform = 'none';
                hero.style.opacity = '1';
            }
            return;
        }

        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
        hero.style.opacity = String(Math.max(0, 1 - scrolled / 700));
    }

    // Lien actif du menu selon la section visible
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

    function setActiveLink() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    let ticking = false;
    function onScroll() {
        if (ticking) {
            return;
        }

        ticking = true;
        globalThis.requestAnimationFrame(() => {
            updateNavbarBackground();
            setActiveLink();
            updateParallax();
            ticking = false;
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    updateParallax();
    setActiveLink();
});

