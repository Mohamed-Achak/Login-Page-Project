// Select input fields and button
const emailField = document.querySelector('input[type="text"]');
const passwordField = document.querySelector('input[type="password"]');
const loginBtn = document.querySelector('.Login'); // login button
const createAccountLink = document.querySelector('.CA'); // "Create account" link

// Login button click
loginBtn.addEventListener('click', () => {
    const email = emailField.value.trim();
    const password = passwordField.value.trim();

    if (!email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    // Send login request to backend
    fetch("http://localhost:3000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    })
    .then(res => res.text())
    .then(data => alert(data))
    .catch(err => console.error(err));
});

// Create account link click
createAccountLink.addEventListener('click', () => {
    window.location.href = "create.html"; // navigate to create account page
});
