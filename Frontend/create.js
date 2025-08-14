// Select input fields and button
const emailField = document.querySelector('input[type="text"]');
const passwordField = document.querySelector('input[type="password"]');
const registerBtn = document.querySelector('.Login'); // same class as login button
const loginLink = document.querySelector('.CA');      // "Already have an account? Login"

// Register button click
registerBtn.addEventListener('click', () => {
    const email = emailField.value.trim();
    const password = passwordField.value.trim();

    if (!email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    // Send register request to backend
    fetch("http://localhost:3000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.text())
    .then(data => {
        alert(data);
        // Redirect to login page after successful registration
        if (data === "User registered successfully!") {
            window.location.href = "login.html";
        }
    })
    .catch(err => console.error(err));
});

// Login link click
loginLink.addEventListener('click', () => {
    window.location.href = "login.html";
});
