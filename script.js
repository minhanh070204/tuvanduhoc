document.addEventListener("DOMContentLoaded", () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Active Nav Links based on Scroll Position ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links .nav-item');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- 3D Parallax Effect (Hero Scene) ---
    const scene = document.querySelector('.scene');
    const parallaxElements = document.querySelectorAll('.parallax');

    if (scene) {
        scene.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

            parallaxElements.forEach((el) => {
                const speed = el.getAttribute('data-speed');
                const x = xAxis * speed;
                const y = yAxis * speed;
                el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            });
        });

        scene.addEventListener('mouseleave', () => {
            parallaxElements.forEach((el) => {
                el.style.transform = `translate3d(0, 0, 0)`;
            });
        });
    }

    // --- Modal Management (Zalo Style 3D Popups) ---
    const mainContent = document.getElementById('main-content');
    const modals = document.querySelectorAll('.modal-overlay');

    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            if (mainContent) {
                mainContent.style.filter = 'blur(6px)';
                mainContent.style.transform = 'translateZ(-100px) scale(0.95)';
            }
        }
    };

    const closeModal = (modal) => {
        modal.classList.remove('active');
        if (mainContent) {
            mainContent.style.filter = 'blur(0)';
            mainContent.style.transform = 'translateZ(0) scale(1)';
        }
        
        // Stop video if closing video modal
        if (modal.id === 'video-modal') {
            const iframe = modal.querySelector('iframe');
            if (iframe) {
                const src = iframe.src;
                iframe.src = src; // Reloading stops the video
            }
        }
    };

    // Bind all elements with `data-open` attribute
    document.querySelectorAll('[data-open]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = btn.getAttribute('data-open');

            // Quick auto-fill check for Country specific apply buttons
            if (modalId === 'consult-modal' && btn.hasAttribute('data-country')) {
                const country = btn.getAttribute('data-country');
                const selectEl = document.getElementById('consult-country');
                if (selectEl) {
                    selectEl.value = country;
                }
            }
            // For video modal, inject the video link dynamically to autoplay
            if (modalId === 'video-modal') {
                const iframe = document.getElementById('youtube-video');
                if (iframe && iframe.src === '') {
                    // Use a generic nature/study placeholder video for demo
                    iframe.src = 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1';
                }
            }

            openModal(modalId);
        });
    });

    // Bind all close buttons
    document.querySelectorAll('[data-close]').forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-close');
            const modal = document.getElementById(modalId);
            if (modal) closeModal(modal);
        });
    });

    // Close on overlay click
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Prevent closing when clicking inside the modal container
    document.querySelectorAll('.modal-container').forEach(container => {
        container.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });

    // --- Toast Notification ---
    const showToast = (message) => {
        const toast = document.getElementById('toast');
        const toastMsg = document.getElementById('toast-msg');
        toastMsg.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 3500);
    };

    // --- Form Submissions ---
    const handleFormSubmit = (formId, successMsg, modalId) => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('button[type="submit"]');
                const originalText = btn.textContent;
                
                btn.textContent = 'Đang xử lý...';
                btn.disabled = true;

                // Simulate API call
                setTimeout(() => {
                    btn.textContent = 'Thành công! 🎉';
                    btn.style.background = '#00C853';
                    
                    setTimeout(() => {
                        const modal = document.getElementById(modalId);
                        if (modal) closeModal(modal);
                        
                        btn.textContent = originalText;
                        btn.style.background = '';
                        btn.disabled = false;
                        form.reset();
                        
                        showToast(successMsg);
                    }, 1000);
                }, 1200);
            });
        }
    };

    handleFormSubmit('consult-form', 'Đăng ký thành công! Chuyên viên sẽ liên hệ sớm.', 'consult-modal');
    handleFormSubmit('login-form', 'Đăng nhập thành công! Đang chuyển hướng...', 'login-modal');
});
