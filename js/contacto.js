document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the page from reloading

    const formData = new FormData(this);
    const button = this.querySelector('button[type="submit"]');
    
    // Change button state
    button.disabled = true;
    button.textContent = 'Enviando...';

    // Send data to PHP in the background
    fetch('enviar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        if (data.trim() === 'success') {
            alert('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.');
            this.reset(); // Clear the form
        } else {
            alert('Hubo un error al enviar el mensaje. Por favor, inténtalo de nuevo.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('Hubo un error de conexión. Por favor, inténtalo de nuevo.');
    })
    .finally(() => {
        // Restore button
        button.disabled = false;
        button.textContent = 'Enviar';
    });
});