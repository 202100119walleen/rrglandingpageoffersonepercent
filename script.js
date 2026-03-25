document.addEventListener('DOMContentLoaded', () => {

    // Advanced Micro-Interactions: Radial Gradient Mouse Tracking for Bento Cards
    const cards = document.querySelectorAll('.hover-fx');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Elegant Scroll Reveals
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal to elements
    const revealElements = document.querySelectorAll('.reveal-text, .reveal, .fade-in-up');
    revealElements.forEach(el => {
        el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });

    // Form Handling - Dashboard Experience
    const investorForm = document.getElementById('investorLeadForm');
    const estValueInput = document.getElementById('estValue');
    const submitBtn = document.getElementById('submitBtn');
    const formSuccess = document.getElementById('formSuccess');
    
    if (estValueInput) {
        // Format Currency Input
        estValueInput.addEventListener('input', function(e) {
            let val = e.target.value.replace(/\D/g, '');
            if (val !== '') {
                val = parseInt(val).toLocaleString('en-US');
            }
            e.target.value = val;
        });
    }

    if (investorForm) {
        investorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // UI State change to loading
            const btnText = submitBtn.querySelector('.btn-text');
            const btnSpinner = submitBtn.querySelector('.btn-spinner');
            const btnIcon = submitBtn.querySelector('.btn-icon');
            
            btnText.style.display = 'none';
            btnIcon.style.display = 'none';
            btnSpinner.style.display = 'inline-block';
            submitBtn.disabled = true;

            // Simulate API Request
            setTimeout(() => {
                // Show Success Widget
                formSuccess.classList.add('active');
                
                // Logging for developer
                const formData = new FormData(investorForm);
                console.log(`[RRG Analytics] Lead securely captured: ${formData.get('fullName')} - ${formData.get('propAddress')} (Valuation: $${formData.get('estValue')})`);
                
                // Reset form state in background
                investorForm.reset();
                btnText.style.display = 'inline-block';
                btnIcon.style.display = 'inline-block';
                btnSpinner.style.display = 'none';
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    // Reset button logic for success overlay
    const resetBtn = document.getElementById('resetBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            formSuccess.classList.remove('active');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const navHeight = document.querySelector('.glass-navbar').offsetHeight;
                const topPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({
                    top: topPosition - navHeight - 20, 
                    behavior: 'smooth'
                });
            }
        });
    });
});
