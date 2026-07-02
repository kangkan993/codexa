const form = document.getElementById("registerForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const error = document.getElementById("error");

document.querySelectorAll(".togglePassword").forEach(icon => {

    icon.addEventListener("click", () => {

        const input = icon.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            icon.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
        } else {
            input.type = "password";
            icon.innerHTML = '<i class="fa-solid fa-eye"></i>';
        }
    });
});

form.addEventListener("submit", (e) => {

    e.preventDefault();

    error.innerHTML = "";
    const inputs = form.querySelectorAll("input");

    for (let input of inputs) {
        if (input.type != "checkbox" && input.value.trim() == "") {
            error.innerHTML = "Please fill all fields.";
            return;
        }
    }

    if(password.value.length < 8){
        error.textContent =
        "Password must contain at least 8 characters.";
        return;
    }

    if (password.value !== confirmPassword.value) {
        error.innerHTML = "Passwords do not match.";
        return;
    }

    if (!document.getElementById("terms").checked) {
        error.innerHTML = "Accept Terms & Conditions.";
        return;
    }

    const btn = document.getElementById("registerBtn");

    btn.innerHTML = "Creating Account...";
    btn.disabled = true;

    setTimeout(() => {
        alert("Account Created Successfully!");
        window.location.href = "login.html";

    }, 2000);

});