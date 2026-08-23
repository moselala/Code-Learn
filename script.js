// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const links = document.querySelectorAll("#navLinks a");

links.forEach(function (link) {

    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
    });

});


// COURSE BUTTON

function startCourse(language) {

    alert(
        "Welcome to Mk.Tech!\n\n" +
        "You selected the " + language + " course.\n\n" +
        "Your lessons will start soon!"
    );

}


// SIGN UP BUTTON

const signup = document.querySelector(".signup");

signup.addEventListener("click", function () {

    alert(
        "Welcome to Mk.Tech!\n\n" +
        "Sign-up functionality can be connected to a database later."
    );

});


// SCROLL ANIMATION

const cards = document.querySelectorAll(".language-card");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }

        });

    },
    {
        threshold: 0.2
    }
);


cards.forEach(function (card) {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "0.6s";

    observer.observe(card);

});

/* =========================
 CONTACT FORM
========================= */
const contactForm =
 document.getElementById("contactForm");
const contactSuccess =
 document.getElementById("contactSuccess");
if (contactForm) {
 contactForm.addEventListener("submit", function(event) {
 event.preventDefault();
 contactSuccess.style.display = "block";
 contactForm.reset();
 setTimeout(function() {
 contactSuccess.style.display = "none";
 }, 5000);
 });
}