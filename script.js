// Task 4: Timing Event - Live Counter
let counter = 0;
const counterValue = document.getElementById("counterValue");

setInterval(function () {
    counter++;
    counterValue.textContent = counter;
}, 1000);

// Task 5: Live Textarea Character Counter
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const maxCharacters = 1000;

messageInput.addEventListener("input", function () {
    const totalCharacters = messageInput.value.length;
    charCount.textContent = totalCharacters + " / " + maxCharacters + " characters";

    if (totalCharacters > maxCharacters) {
        charCount.style.color = "red";
    } else {
        charCount.style.color = "#16a085";
    }
});

// Task 5: Contact Form Validation Without Default Validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value.trim();
    const message = document.getElementById("message").value.trim();

    let errors = [];

    if (name === "") {
        errors.push("Name cannot be empty.");
    }

    if (email === "") {
        errors.push("Email cannot be empty.");
    } else if (!email.includes("@")) {
        errors.push("Email must contain @.");
    }

    if (age === "") {
        errors.push("Age cannot be empty.");
    } else if (!/^[0-9]+$/.test(age)) {
        errors.push("Age must be numeric.");
    }

    if (message === "") {
        errors.push("Message cannot be empty.");
    } else if (message.length > maxCharacters) {
        errors.push("Message cannot be more than 1000 characters.");
    }

    if (errors.length > 0) {
        formMessage.className = "form-message error";
        formMessage.innerHTML = errors.join("<br>");
        alert(errors.join("\n"));
    } else {
        formMessage.className = "form-message success";
        formMessage.textContent = "Your form has been submitted successfully!";
        alert("Your form has been submitted successfully!");
        contactForm.reset();
        charCount.textContent = "0 / 1000 characters";
        charCount.style.color = "#16a085";
    }
});
