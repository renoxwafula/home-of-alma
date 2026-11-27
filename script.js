// Simple script to handle "Apply" button clicks
document.querySelectorAll('.btn-small').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent the link from jumping
        alert('Thank you for your interest! In a real site, this would open an application form.');
    });
});