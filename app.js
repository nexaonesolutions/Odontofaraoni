document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. HEADER SCROLL EFFECT
       ========================================================================== */
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init on load in case page is already scrolled

    /* ==========================================================================
       2. MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const toggleMenu = () => {
        mobileToggle.classList.toggle('open');
        navMenu.classList.toggle('open');
    };
    
    const closeMenu = () => {
        mobileToggle.classList.remove('open');
        navMenu.classList.remove('open');
    };
    
    mobileToggle.addEventListener('click', toggleMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    /* ==========================================================================
       3. TESTIMONIALS SLIDER
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const indicators = document.querySelectorAll('.indicator');
    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');
    let currentSlide = 0;
    let autoPlayTimer = null;
    
    const showSlide = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        
        // Wrap-around bounds checking
        currentSlide = (index + slides.length) % slides.length;
        
        slides[currentSlide].classList.add('active');
        indicators[currentSlide].classList.add('active');
    };
    
    const nextSlide = () => showSlide(currentSlide + 1);
    const prevSlide = () => showSlide(currentSlide - 1);
    
    // Controls click listeners
    if (btnNext && btnPrev) {
        btnNext.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
        btnPrev.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }
    
    // Indicators click listeners
    indicators.forEach(ind => {
        ind.addEventListener('click', (e) => {
            const slideIndex = parseInt(e.target.getAttribute('data-slide'));
            showSlide(slideIndex);
            resetAutoPlay();
        });
    });
    
    // Auto-play methods
    const startAutoPlay = () => {
        autoPlayTimer = setInterval(nextSlide, 5000);
    };
    
    const resetAutoPlay = () => {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            startAutoPlay();
        }
    };
    
    startAutoPlay();

    /* ==========================================================================
       4. FAQ ACCORDION INTERACTIVITY
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const isActive = faqItem.classList.contains('active');
            
            // Close all other FAQ items first
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                const ans = item.querySelector('.faq-answer');
                ans.style.maxHeight = null;
            });
            
            // Toggle current item
            if (!isActive) {
                faqItem.classList.add('active');
                const answer = faqItem.querySelector('.faq-answer');
                // Calculate and set explicit scrollHeight for slide animation
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ==========================================================================
       5. TELEPHONE INPUT MASK (BRAZIL FORMAT)
       ========================================================================== */
    const phoneInput = document.getElementById('form-phone');
    
    const maskPhone = (value) => {
        if (!value) return "";
        value = value.replace(/\D/g, ""); // Remove non-digits
        
        if (value.length > 11) value = value.substring(0, 11);
        
        if (value.length > 6) {
            return `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7)}`;
        } else if (value.length > 2) {
            return `(${value.substring(0, 2)}) ${value.substring(2)}`;
        } else if (value.length > 0) {
            return `(${value}`;
        }
        return value;
    };
    
    phoneInput.addEventListener('input', (e) => {
        e.target.value = maskPhone(e.target.value);
    });

    /* ==========================================================================
       6. ONLINE SCHEDULING & WHATSAPP INTEGRATION
       ========================================================================== */
    const bookingForm = document.getElementById('whatsapp-booking-form');
    const successModal = document.getElementById('success-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    
    const validateForm = () => {
        let isValid = true;
        const nameInput = document.getElementById('form-name');
        const treatmentSelect = document.getElementById('form-treatment');
        
        // Validate Name
        if (nameInput.value.trim().length < 3) {
            nameInput.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            nameInput.parentElement.classList.remove('invalid');
        }
        
        // Validate Phone (Format: (XX) XXXXX-XXXX or similar)
        const rawPhone = phoneInput.value.replace(/\D/g, "");
        if (rawPhone.length < 10 || rawPhone.length > 11) {
            phoneInput.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            phoneInput.parentElement.classList.remove('invalid');
        }
        
        // Validate Treatment Selection
        if (!treatmentSelect.value) {
            treatmentSelect.parentElement.classList.add('invalid');
            isValid = false;
        } else {
            treatmentSelect.parentElement.classList.remove('invalid');
        }
        
        return isValid;
    };
    
    // Clear validation warnings on input focus/changes
    document.querySelectorAll('#whatsapp-booking-form input, #whatsapp-booking-form select').forEach(element => {
        element.addEventListener('input', () => {
            element.parentElement.classList.remove('invalid');
        });
        element.addEventListener('change', () => {
            element.parentElement.classList.remove('invalid');
        });
    });

    const handleFormSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        const name = document.getElementById('form-name').value.trim();
        const phone = phoneInput.value;
        const period = document.getElementById('form-period').value;
        const treatment = document.getElementById('form-treatment').value;
        const userMsg = document.getElementById('form-message').value.trim();
        
        // Clinic WhatsApp details (Sarandi clinical number: 5544997550279)
        const clinicPhoneNumber = "5544997550279";
        
        // Build beautiful, clean message payload for the dental secretary
        let wppText = `Olá, equipe da *Odontologia Faraoni*!\n`;
        wppText += `Gostaria de realizar um pré-agendamento de consulta pelo site.\n\n`;
        wppText += `📌 *Dados do Paciente:*\n`;
        wppText += `• *Nome:* ${name}\n`;
        wppText += `• *WhatsApp:* ${phone}\n\n`;
        wppText += `🔍 *Preferências de Consulta:*\n`;
        wppText += `• *Tratamento de Interesse:* ${treatment}\n`;
        wppText += `• *Período Preferencial:* ${period}\n`;
        
        if (userMsg) {
            wppText += `\n💬 *Mensagem Adicional:* \n_"${userMsg}"_`;
        }
        
        // Encode URL parameters securely
        const encodedText = encodeURIComponent(wppText);
        const whatsappUrl = `https://api.whatsapp.com/send?phone=${clinicPhoneNumber}&text=${encodedText}`;
        
        // Open WhatsApp in a new tab safely
        window.open(whatsappUrl, '_blank');
        
        // Show success modal feedback on page
        successModal.classList.add('open');
        
        // Reset form inputs after sending
        bookingForm.reset();
    };
    
    bookingForm.addEventListener('submit', handleFormSubmit);
    
    // Modal close controls
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => {
            successModal.classList.remove('open');
        });
    }
    
    // Close modal if background clicked
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('open');
        }
    });

    /* ==========================================================================
       7. ACTIVE NAVLINK TRACKING ON SCROLL (INTERSECTION OBSERVER)
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Track active when in middle 40% of viewport
        threshold: 0
    };
    
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    
    const scrollObserver = new IntersectionObserver(observerCallback, observerOptions);
    sections.forEach(section => scrollObserver.observe(section));

    /* ==========================================================================
       8. SMOOTH SCROLL FOR ALL INTERNAL LINKS
       ========================================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Account for height of the fixed header
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
