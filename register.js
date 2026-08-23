const registerForm = document.getElementById("registerForm");

const successMessage =
    document.getElementById("successMessage");


/* =========================
   SHOW / HIDE PASSWORD
========================= */

function togglePassword(inputId, button) {

    const input = document.getElementById(inputId);

    if (input.type === "password") {

        input.type = "text";

        button.textContent = "🙈";

    } else {

        input.type = "password";

        button.textContent = "👁";

    }
}


/* =========================
   REGISTER FORM
========================= */

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();


    // GET VALUES

    const fullName =
        document.getElementById("fullName").value.trim();

    const username =
        document.getElementById("username").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const password =
        document.getElementById("password").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    // ERROR ELEMENTS

    const nameError =
        document.getElementById("nameError");

    const usernameError =
        document.getElementById("usernameError");

    const emailError =
        document.getElementById("emailError");

    const passwordError =
        document.getElementById("passwordError");

    const confirmError =
        document.getElementById("confirmError");


    // CLEAR OLD ERRORS

    nameError.textContent = "";
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmError.textContent = "";

    successMessage.style.display = "none";


    let valid = true;


    // NAME VALIDATION

    if (fullName.length < 3) {

        nameError.textContent =
            "Please enter your full name.";

        valid = false;
    }


    // USERNAME VALIDATION

    if (username.length < 3) {

        usernameError.textContent =
            "Username must contain at least 3 characters.";

        valid = false;
    }


    // EMAIL VALIDATION

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        valid = false;
    }


    // PASSWORD VALIDATION

    if (password.length < 8) {

        passwordError.textContent =
            "Password must contain at least 8 characters.";

        valid = false;
    }


    // CONFIRM PASSWORD

    if (password !== confirmPassword) {

        confirmError.textContent =
            "Passwords do not match.";

        valid = false;
    }


    // SUCCESS

    if (valid) {

        successMessage.style.display = "block";

        successMessage.textContent =
            "🎉 Account created successfully! Welcome to Mk.Tech, "
            + fullName + "!";

        registerForm.reset();

    }

});