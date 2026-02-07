document.querySelectorAll('.question-btn').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        const icon = button.querySelector('.icon');
        
        const isOpen = faqItem.classList.toggle('active');
        
        if (isOpen) {
            icon.src = './assets/images/icon-minus.svg';
        } else {
            icon.src = './assets/images/icon-plus.svg';
        }
    });
});