const form = document.getElementById('form');
const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');
const consentBox = document.getElementById('consent');
const firstNameParagraph = document.getElementById("first-name-paragraph");
const lastNameParagraph = document.getElementById("last-name-paragraph");
const emailParagraph = document.getElementById("email-paragraph");
const messageParagraph = document.getElementById("message-paragraph");
const queryParagraph = document.getElementById("query-error");
const consentBoxParagraph = document.getElementById("checkbox-paragraph")

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (firstName.value.trim() === "") {
        firstName.classList.add("error");
        firstNameParagraph.classList.remove("hidden");
    } else {
        firstName.classList.remove("error");
        firstName.classList.add("success");
        firstNameParagraph.classList.add("hidden");
    }

    if (lastName.value.trim() === "") {
        lastName.classList.add("error");
        lastNameParagraph.classList.remove("hidden");
    } else {
        lastName.classList.remove("error");
        lastName.classList.add("success");
        lastNameParagraph.classList.add("hidden");
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailBox.value)) {
        emailBox.classList.add("error");
        emailParagraph.classList.remove("hidden");
    } else {
        emailBox.classList.remove("error");
        emailBox.classList.add("success");
        emailParagraph.classList.add("hidden");
    }

    const queryType = document.querySelector('input[name="querytype"]:checked');

    if (!queryType) {
        queryParagraph.classList.remove("hidden");
    } else {
        queryParagraph.classList.add("hidden");
    }

    if (messageBox.value.trim() === "") {
        messageBox.classList.add("error");
        messageParagraph.classList.remove("hidden");
    } else {
        messageBox.classList.remove("error");
        messageBox.classList.add("success");
        messageParagraph.classList.add("hidden");
    }

    if (!consentBox.checked) {
        consentBox.classList.add("error");
        consentBoxParagraph.classList.remove("hidden")
    } else {
        consentBox.classList.remove("error");
        consentBox.classList.add("hidden")
    }


    const allInputs = document.querySelectorAll('.error');
    const successToast = document.getElementById('success-toast');

    if (allInputs.length === 0) {
        successToast.classList.remove('hidden');
        form.reset();
        setTimeout(() => {
            successToast.classList.add('hidden');
        }, 3000);
    }
});
