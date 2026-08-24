const registerForm = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

registerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    // GET VALUES
    const fullName =
        document.getElementById("fullName").value.trim();

    const username =
        document.getElementById("username").value.trim();

    const email =
        document.getElementById("email").value.trim();


    // ERROR ELEMENTS
    const nameError =
        document.getElementById("nameError");

    const usernameError =
        document.getElementById("usernameError");

    const emailError =
        document.getElementById("emailError");


    // CLEAR OLD ERRORS
    nameError.textContent = "";
    usernameError.textContent = "";
    emailError.textContent = "";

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


    // STOP IF INVALID
    if (!valid) {
        return;
    }


    // SEND TO FORMSPREE
    try {

        const response = await fetch(
            registerForm.action,
            {
                method: "POST",
                body: new FormData(registerForm),
                headers: {
                    "Accept": "application/json"
                }
            }
        );


        // SUCCESS
        if (response.ok) {

            successMessage.style.display = "block";

            successMessage.textContent =
                "🎉 Registration submitted successfully! Welcome to Mk.Tech, "
                + fullName + "!";

            registerForm.reset();

        }


        // ERROR FROM FORMSPREE
        else {

            successMessage.style.display = "block";

            successMessage.textContent =
                "❌ Something went wrong. Please try again.";

        }

    }


    // INTERNET/CONNECTION ERROR
    catch (error) {

        successMessage.style.display = "block";

        successMessage.textContent =
            "❌ Unable to submit the registration. Please check your internet connection.";

    }

});