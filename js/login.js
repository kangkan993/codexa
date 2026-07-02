const form = document.getElementById("loginForm");
const username = document.getElementById("username");
const password = document.getElementById("password");
const error = document.getElementById("error");
const btn = document.getElementById("loginBtn");

const togglePassword = document.getElementById("togglePassword");

// Show / Hide Password
togglePassword.addEventListener("click", () => {

    if(password.type === "password"){
        password.type = "text";
        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye-slash"></i>';
    }
    else{
        password.type = "password";
        togglePassword.innerHTML =
        '<i class="fa-solid fa-eye"></i>';
    }

});


// Form Validation

form.addEventListener("submit", function(e){

    e.preventDefault();

    error.textContent = "";

    if(username.value.trim() === ""){
        error.textContent = "Username is required.";
        return;
    }

    if(password.value.trim() === ""){
        error.textContent = "Password is required.";
        return;
    }

    if(password.value.length < 8){
        error.textContent =
        "Password must contain at least 8 characters.";
        return;
    }

    // Loading Effect

    btn.classList.add("loading");
    btn.innerHTML = "Logging in...";

    setTimeout(()=>{

        alert("Login Successful!");

        btn.classList.remove("loading");
        btn.innerHTML = "Login";

        form.reset();

    },2000);

});