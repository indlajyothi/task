
const API_BASE_URL = "https://worksim-ai-backend.onrender.com";

const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const career_interest = document.getElementById("role").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    message.style.color = "red";

    if (!name || !email || !career_interest || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must have at least 8 characters.";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        return;
    }

    if (!terms) {
        message.textContent = "Please accept the Terms & Conditions.";
        return;
    }

    try {
        message.style.color = "#8b5cf6";
        message.textContent = "Creating your account...";

        const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password,
                career_interest
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Registration failed.");
        }

        sessionStorage.setItem("worksim_token", result.token);
        sessionStorage.setItem("worksim_user", JSON.stringify(result.user));

        message.style.color = "#42eac5";
        message.textContent = "Account created successfully!";

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);

    } catch (error) {
        message.style.color = "red";
        message.textContent = error.message || "Server connection failed.";
    }
});
