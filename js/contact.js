// Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    setupContactForm();
});

function setupContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (!BoldBright.validateForm(this)) {
                BoldBright.cart.showNotification('Please fill in all required fields.', 'warning');
                return;
            }
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Show loading state
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            BoldBright.showLoading(submitBtn, originalText);
            
            // Simulate form submission
            setTimeout(() => {
                BoldBright.cart.showNotification('Thank you for your message! We will get back to you soon.', 'success');
                this.reset();
                BoldBright.hideLoading(submitBtn, originalText);
            }, 2000);
        });
    }
}
