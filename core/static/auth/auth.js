// Show / Hide Password Toggle
document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const input = document.getElementById(btn.dataset.togglePassword);
        if (!input) return;

        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        btn.textContent = isHidden ? "Hide" : "Show";
        btn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
    });
});

// Live Password Strength Meter (Register Page)
const regPassword = document.getElementById("reg-password");
const strengthBars = document.getElementById("strength-bars");
const strengthLabel = document.getElementById("strength-label");

if (regPassword && strengthBars && strengthLabel) {
    const labels = ["", "Weak", "Fair", "Good", "Strong"];

    regPassword.addEventListener("input", () => {
        const val = regPassword.value;
        let score = 0;

        if (val.length >= 8) score++;
        if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
        if (/\d/.test(val)) score++;
        if (/[^A-Za-z0-9]/.test(val)) score++;

        strengthBars.dataset.score = val ? String(Math.max(1, score)) : "0";
        strengthLabel.textContent = val ? labels[Math.max(1, score)] : "";
    });
}

// Confirm Password Validation
const registerForm = document.getElementById("register-form");
const regConfirm = document.getElementById("reg-confirm");
const confirmError = document.getElementById("confirm-error");

if (registerForm && regPassword && regConfirm && confirmError) {
    const checkMatch = () => {
        if (regConfirm.value && regPassword.value !== regConfirm.value) {
            confirmError.textContent = "Passwords do not match.";
            return false;
        }
        confirmError.textContent = "";
        return true;
    };

    regConfirm.addEventListener("input", checkMatch);
    regPassword.addEventListener("input", checkMatch);

    registerForm.addEventListener("submit", (e) => {
        if (!checkMatch()) {
            e.preventDefault();
            regConfirm.focus();
        }
    });
}