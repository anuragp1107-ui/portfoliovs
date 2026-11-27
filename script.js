ScrollReveal().reveal('.hero-left', { origin: 'left', distance: '50px', duration: 1000, delay: 300 });
ScrollReveal().reveal('.hero-right', { origin: 'right', distance: '50px', duration: 1000, delay: 500 });
ScrollReveal().reveal('.navbar', { origin: 'top', distance: '20px', duration: 800, delay: 200 });
ScrollReveal().reveal('.about-img', { origin: 'left', distance: '50px', duration: 1000, delay: 200 });
ScrollReveal().reveal('.about-content', { origin: 'right', distance: '50px', duration: 1000, delay: 300 });
ScrollReveal().reveal('.skills-section', { origin: 'bottom', distance: '50px', duration: 1000, delay: 300 });

function sendwhatsapp() {
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    if (!name || !email || !message) {
        alert('Please fill in all fields before sending a WhatsApp message.');
        return;
    }
    const text = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const encoded = encodeURIComponent(text);
    const phoneNumber = '8573859718'; // replace with full international format if needed (e.g., 919999999999)
    const link = `https://wa.me/${phoneNumber}?text=${encoded}`;
    window.open(link, '_blank');
}