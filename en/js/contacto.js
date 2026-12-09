document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop the page from reloading

    const formData = new FormData(this);
    const button = this.querySelector('button[type="submit"]');
    
    // Change button state
    button.disabled = true;
    button.textContent = 'Sending...';

    // Send data to PHP in the background
    fetch('enviar.php', {
        method: 'POST',
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        if (data.trim() === 'success') {
            alert('Message sent successfully! We will contact you soon.');
            this.reset(); // Clear the form
        } else {
            alert('There was an error sending the message. Please try again.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was a connection error. Please try again.');
    })
    .finally(() => {
        // Restore button
        button.disabled = false;
        button.textContent = 'Send';
    });
});