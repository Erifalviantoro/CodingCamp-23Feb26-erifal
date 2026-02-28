// Welcome "Hi Name"
let userName = prompt("Masukkan nama kamu:");
if (userName) {
    document.getElementById("welcome-speech").innerText = "Hi " + userName;
}

// Form Validation + Show Result
document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    let resultBox = document.getElementById("result");
    resultBox.classList.remove("hidden");

    resultBox.innerHTML = `
        <h3 class="font-bold text-lg">Message Sent Successfully</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Message:</b> ${message}</p>
    `;
});