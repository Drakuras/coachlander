document.addEventListener('DOMContentLoaded', () => {
    const ctaButton = document.getElementById('get-started');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const AFFILIATE_LINK = 'https://trksy.org/aff_c?offer_id=4280&aff_id=32911';

    // CTA Redirect with delay
    if (ctaButton) {
        ctaButton.addEventListener('click', (e) => {
            e.preventDefault();
            ctaButton.style.opacity = '0.7';
            ctaButton.innerText = 'Redirecting...';
            
            setTimeout(() => {
                window.location.href = AFFILIATE_LINK;
            }, 150);
        });
    }

    // FAQ Accordion
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});
