document.addEventListener('DOMContentLoaded', function () {

    document.getElementById('contact-form').addEventListener('submit', function (e) {

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const errorMessage = document.getElementById('error-message');

        // clear any existing error messages
        errorMessage.textContent = '';

        // validate form fields
        if (name === '') {
            errorMessage.textContent = 'Field Name is incorrect. Please enter your name';
            e.preventDefault(); // Prevent form submission
            return;
        }

        // check if name consists of two words
        if (name.split(' ').length < 2) {
            errorMessage.textContent = 'Field Name is incorrect. Please enter your name and surname';
            e.preventDefault(); // Prevent form submission
            return;
        }

        if (!validateEmail(email)) {
            errorMessage.textContent = 'Field Email is incorrect. Please enter a valid email address.';
            e.preventDefault(); // Prevent form submission
            return;
        }

        if (!message) {
            errorMessage.textContent = 'Field Message is incorrect. Please enter your message.';
            e.preventDefault(); // Prevent form submission
            return;
        }

    });

    // Email validation function
    function validateEmail(email) {
        const emailRegex = /^([\w\.\-]+)@([\w\-]+)((\.(\w){2,3})+)$/;
        return emailRegex.test(email);
    }
});