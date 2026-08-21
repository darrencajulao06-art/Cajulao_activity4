document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("loginMessage");

    if (username === "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your username or email.";
        return;
    }

    if (password === "") {
        message.style.color = "red";
        message.innerHTML = "Please enter your password.";
        return;
    }

    if (password.length < 6) {
        message.style.color = "red";
        message.innerHTML = "Password must be at least 6 characters.";
        return;
    }

    message.style.color = "green";
    message.innerHTML = "Login successful!";
});

function togglePassword() {
    const passwordInput = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        toggle.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        toggle.textContent = "Show";
    }
}