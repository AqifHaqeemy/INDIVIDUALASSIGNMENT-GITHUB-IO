// Wait for page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get the login form
    const loginForm = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');
    
    // When form is submitted
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Stop form from reloading page
        
        // Get what user typed
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Hardcoded credentials (as per assignment)
        const correctUsername = 'admin';
        const correctPassword = 'admin123';
        
        // Check if they match
        if (username === correctUsername && password === correctPassword) {
            // SUCCESS - go to dashboard
            window.location.href = 'dashboard.html';
        } else {
            // FAIL - show error message
            errorMsg.classList.remove('d-none'); // Show error
        }
    });
});