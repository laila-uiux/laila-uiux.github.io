const form = document.getElementById("bouquet-form");
const result = document.getElementById("form-result");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    result.textContent = "Message received! Your flowers are being arranged!";
    form.reset();
});