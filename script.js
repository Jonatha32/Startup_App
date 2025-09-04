// Checklist Animation
function animateChecklist() {
    const checks = ['check1', 'check2', 'check3'];
    const borders = document.querySelectorAll('.rounded-full.border-2');
    
    checks.forEach((checkId, index) => {
        setTimeout(() => {
            const check = document.getElementById(checkId);
            const border = borders[index];
            
            if (border && check) {
                // Update border color and show checkmark
                border.classList.remove('border-gray-300');
                border.classList.add('border-primary', 'bg-primary');
                check.classList.remove('opacity-0');
                check.classList.add('opacity-100');
                
                // Reset after delay
                setTimeout(() => {
                    border.classList.add('border-gray-300');
                    border.classList.remove('border-primary', 'bg-primary');
                    check.classList.add('opacity-0');
                    check.classList.remove('opacity-100');
                }, 2500);
            }
        }, index * 1200);
    });
}

// Start animation and repeat
animateChecklist();
setInterval(animateChecklist, 8000);

// Pricing Toggle
const pricingToggle = document.getElementById('pricing-toggle');
const toggleDot = document.getElementById('toggle-dot');
const enterprisePrice = document.getElementById('enterprise-price');
let isYearly = false;

if (pricingToggle) {
    pricingToggle.addEventListener('click', () => {
        isYearly = !isYearly;
        
        if (isYearly) {
            toggleDot.classList.remove('translate-x-1');
            toggleDot.classList.add('translate-x-6');
            pricingToggle.classList.remove('bg-gray-300');
            pricingToggle.classList.add('bg-primary');
            if (enterprisePrice) enterprisePrice.textContent = '$56';
        } else {
            toggleDot.classList.remove('translate-x-6');
            toggleDot.classList.add('translate-x-1');
            pricingToggle.classList.remove('bg-primary');
            pricingToggle.classList.add('bg-gray-300');
            if (enterprisePrice) enterprisePrice.textContent = '$75';
        }
    });
}

// Video Modal
const demoBtn = document.getElementById('demo-btn');
const videoModal = document.getElementById('video-modal');
const closeModal = document.getElementById('close-modal');

if (demoBtn && videoModal && closeModal) {
    demoBtn.addEventListener('click', () => {
        videoModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });

    closeModal.addEventListener('click', () => {
        videoModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !videoModal.classList.contains('hidden')) {
            videoModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });

    // Close modal on backdrop click
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
        }
    });
}

// Success Toast
function showSuccessToast() {
    const toast = document.getElementById('success-toast');
    if (toast) {
        toast.classList.remove('translate-x-full');
        toast.classList.add('translate-x-0');
        
        setTimeout(() => {
            toast.classList.remove('translate-x-0');
            toast.classList.add('translate-x-full');
        }, 4000);
    }
}

// CTA Button Handlers
const ctaButtons = document.querySelectorAll('button');
ctaButtons.forEach(button => {
    if (button.textContent.includes('Start Enterprise') || 
        button.textContent.includes('Start Professional') ||
        button.textContent.includes('Request Demo')) {
        button.addEventListener('click', () => {
            showSuccessToast();
        });
    }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.bg-white.rounded-3xl, .bg-gradient-to-br').forEach(el => {
    observer.observe(el);
});

// Add CSS animation classes
const style = document.createElement('style');
style.textContent = `
    .animate-fade-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    /* Focus states for accessibility */
    button:focus,
    a:focus {
        outline: 2px solid #0ea5e9;
        outline-offset: 2px;
    }
    
    /* Hover effects */
    .hover\\:scale-105:hover {
        transform: scale(1.05);
    }
    
    /* Professional animations */
    .animate-float {
        animation: float 6s ease-in-out infinite;
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    /* Gradient animations */
    .animate-gradient {
        background-size: 200% 200%;
        animation: gradientShift 8s ease infinite;
    }
    
    @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
`;
document.head.appendChild(style);