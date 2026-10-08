/* ================================================================
   NGUENDA EVENT - MAIN INTERACTIVE SCRIPT
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ======================== 1. LOADER ========================
    const loader = document.getElementById('loader');
    document.body.classList.add('loading');

    const hideLoader = () => {
        if (loader && !loader.classList.contains('hidden')) {
            loader.classList.add('hidden');
            document.body.classList.remove('loading');
            
            // Initialisation de la librairie d'animations AOS
            if (typeof AOS !== 'undefined') {
                AOS.init({
                    duration: 800,
                    easing: 'ease-out-cubic',
                    once: true,
                    offset: 60
                });
            }
        }
    };

    window.addEventListener('load', () => {
        setTimeout(hideLoader, 2400);
    });

    // Sécurité : masquer le loader après 4 secondes au maximum
    setTimeout(hideLoader, 4000);


    // ======================== 2. NAVIGATION ========================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Effet d'apparition du fond au scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle menu mobile
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('open');
            document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Fermer le menu au clic sur un lien
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // Lien actif selon la section visible
    const sections = document.querySelectorAll('section[id]');
    function highlightActiveNavLink() {
        const scrollPosition = window.pageYOffset + 140;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPosition >= top && scrollPosition < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightActiveNavLink);


    // ======================== 3. SMOOTH SCROLL ========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offset = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offset,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ======================== 4. VIDÉO EN BOUCLE SANS SON ========================
    const galleryVideo = document.getElementById('gallery-video');
    const videoMuteBtn = document.getElementById('video-mute-btn');

    if (galleryVideo) {
        galleryVideo.muted = true;
        galleryVideo.loop = true;

        // Assure la lecture automatique en sourdine
        const playPromise = galleryVideo.play();
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Si autoplay bloqué par le navigateur, réessayer lors du premier clic/scroll
                const unlockAutoplay = () => {
                    galleryVideo.muted = true;
                    galleryVideo.play().catch(() => {});
                    window.removeEventListener('click', unlockAutoplay);
                    window.removeEventListener('scroll', unlockAutoplay);
                };
                window.addEventListener('click', unlockAutoplay, { once: true });
                window.addEventListener('scroll', unlockAutoplay, { once: true });
            });
        }

        // Bouton bascule Muet / Audio
        if (videoMuteBtn) {
            videoMuteBtn.addEventListener('click', () => {
                galleryVideo.muted = !galleryVideo.muted;
                const isMuted = galleryVideo.muted;
                videoMuteBtn.innerHTML = isMuted 
                    ? '<i data-lucide="volume-x"></i>' 
                    : '<i data-lucide="volume-2"></i>';
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons({
                        attrs: {
                            class: ['lucide']
                        },
                        nameAttr: 'data-lucide'
                    });
                }
            });
        }
    }


    // ======================== 5. FORMULAIRE -> WHATSAPP ========================
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const firstName = (document.getElementById('firstName')?.value || '').trim();
            const lastName = (document.getElementById('lastName')?.value || '').trim();
            const email = (document.getElementById('email')?.value || '').trim();
            const phone = (document.getElementById('phone')?.value || '').trim();
            const eventType = document.getElementById('eventType')?.value || 'Non précisé';
            const eventDate = document.getElementById('eventDate')?.value || '';
            const guestCount = (document.getElementById('guestCount')?.value || '').trim();
            const message = (document.getElementById('message')?.value || '').trim();

            // Services sélectionnés
            const selectedServices = [];
            document.querySelectorAll('input[name="services"]:checked').forEach(cb => {
                selectedServices.push(cb.value);
            });

            // Construction du message WhatsApp professionnel et raffiné
            let waText = `✨ *DEMANDE DE PRESTATION - NGUENDA EVENT* ✨\n\n`;
            waText += `👤 *Client :* ${firstName} ${lastName}\n`;
            waText += `📞 *Téléphone :* ${phone}\n`;
            waText += `📧 *Email :* ${email}\n`;
            waText += `🎉 *Type d'événement :* ${eventType}\n`;

            if (selectedServices.length > 0) {
                waText += `🛎️ *Prestations souhaitées :* ${selectedServices.join(', ')}\n`;
            }

            if (eventDate) {
                const formattedDate = new Date(eventDate).toLocaleDateString('fr-BE', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });
                waText += `📅 *Date prévue :* ${formattedDate}\n`;
            }

            if (guestCount) {
                waText += `👥 *Nombre d'invités estimés :* ${guestCount}\n`;
            }

            if (message) {
                waText += `\n💬 *Détails & Souhaits :*\n${message}\n`;
            }

            waText += `\n📍 *Zone :* Liège & déplacements`;

            const encodedText = encodeURIComponent(waText);
            const whatsappUrl = `https://wa.me/32465202874?text=${encodedText}`;

            window.open(whatsappUrl, '_blank');
        });
    }


    // ======================== 6. WHATSAPP FLOTTANT & RETOUR HAUT ========================
    const whatsappFloat = document.getElementById('whatsapp-float');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;

        if (whatsappFloat) {
            if (scrollY > 350) {
                whatsappFloat.classList.add('visible');
            } else {
                whatsappFloat.classList.remove('visible');
            }
        }

        if (backToTop) {
            if (scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    // ======================== 7. EFFET 3D TILT SUR LE CATALOGUE ========================
    const catalogueCards = document.querySelectorAll('.catalogue-card');

    catalogueCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 28;
            const rotateY = (centerX - x) / 28;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });


    // ======================== 8. EFFET PARALLAXE LÉGER DU HERO ========================
    let isTicking = false;
    window.addEventListener('scroll', () => {
        if (!isTicking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const heroBg = document.querySelector('.hero-bg-img');
                if (heroBg && scrolled < window.innerHeight) {
                    heroBg.style.transform = `scale(${1 + scrolled * 0.00008}) translateY(${scrolled * 0.12}px)`;
                }
                isTicking = false;
            });
            isTicking = true;
        }
    });


    // ======================== 9. INITIALISATION LUCIDE ICONS ========================
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

});
