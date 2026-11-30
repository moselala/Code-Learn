/* =========================
 CONTACT FORM
========================= */
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
if (contactForm && contactStatus) {
 contactForm.addEventListener("submit", async function(event) {
 event.preventDefault();
 contactStatus.textContent = "Sending your message...";
 try {
 const response = await fetch(contactForm.action, {
 method: "POST",
 body: new FormData(contactForm),
 headers: {
 "Accept": "application/json"
 }
 });
 if (response.ok) {
 contactStatus.textContent =
 "Thank you! Your message has been sent successfully.";
 contactForm.reset();
 } else {
 contactStatus.textContent =
 "Sorry, your message could not be sent. Please try again.";
 }
 } catch (error) {
 contactStatus.textContent =
 "Network error. Please check your internet and try again.";
 }
 });
}
