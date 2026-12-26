
const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const role = document.getElementById("role").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const terms = document.getElementById("terms").checked;

    if (!name || !email || !role || !password || !confirmPassword) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (password.length < 8) {
        message.textContent = "Password must contain at least 8 characters.";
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

    const submitButton = signupForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    message.textContent = "Creating your account...";
    message.style.color = "#42eac5";

    try {
        const response = await fetch(
            "http://127.0.0.1:5000/api/auth/register",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password,
                    career_interest: role
                })
            }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || "Registration failed.");
        }

        sessionStorage.setItem("worksim_token", data.token);
        sessionStorage.setItem("worksim_user", JSON.stringify(data.user));

        message.textContent = "Account created successfully! Redirecting...";
        message.style.color = "#42eac5";

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    } catch (error) {
        message.textContent = error.message || "Unable to connect to backend.";
        message.style.color = "#ff8eaa";
    } finally {
        submitButton.disabled = false;
    }
});
