
const API_BASE_URL = "https://worksim-ai-backend.onrender.com";

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

// Show / Hide Password
togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show";
});

// Forgot Password
document.getElementById("forgotLink").addEventListener("click", (event) => {
    event.preventDefault();
    message.style.color = "#8b5cf6";
    message.textContent = "Password recovery will be available soon.";
});

// Login with Live Backend
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;
    const remember = document.getElementById("remember").checked;

    message.style.color = "red";

    if (!email || !password) {
        message.textContent = "Please enter your email and password.";
        return;
    }

    try {
        message.style.color = "#8b5cf6";
        message.textContent = "Authenticating your account...";

        const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Login failed.");
        }

        const storage = remember ? localStorage : sessionStorage;

        storage.setItem("worksim_token", result.token);
        storage.setItem("worksim_user", JSON.stringify(result.user));

        message.style.color = "#42eac5";
        message.textContent = "Login successful! Welcome to WorkSim AI.";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1200);

    } catch (error) {
        message.style.color = "#ff6b6b";
        message.textContent = error.message || "Unable to connect to server.";
    }
});
