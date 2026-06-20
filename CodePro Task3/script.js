// script.js
// Get Form Element
const form = document.getElementById("profileForm");

// Get Input Fields
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const bioInput = document.getElementById("bio");

// Success Message Element
const successMessage = document.getElementById("successMessage");

// Real-Time Validation Event Listeners
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
bioInput.addEventListener("input", validateBio);

// Display Error Message and Error Styling
function setError(input, message) {
    const error = input.nextElementSibling;

    error.textContent = message;

    input.classList.add("input-error");
    input.classList.remove("input-success");
}

// Display Success Styling
function setSuccess(input) {
    const error = input.nextElementSibling;

    error.textContent = "";

    input.classList.remove("input-error");
    input.classList.add("input-success");
}

// Validate Full Name Field
function validateName() {
    const value = nameInput.value.trim();

    if (value === "") {
        setError(nameInput, "Name is required");
        return false;
    }

    if (value.length < 3) {
        setError(nameInput, "Minimum 3 characters required");
        return false;
    }

    setSuccess(nameInput);
    return true;
}

// Validate Email Address
function validateEmail() {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const value = emailInput.value.trim();

    if (value === "") {
        setError(emailInput, "Email is required");
        return false;
    }

    if (!emailPattern.test(value)) {
        setError(emailInput, "Enter a valid email");
        return false;
    }

    setSuccess(emailInput);
    return true;
}

// Validate Phone Number
function validatePhone() {

    const phonePattern =
        /^\d{10,11}$/;

    const value = phoneInput.value.trim();

    if (value === "") {
        setError(phoneInput, "Phone number is required");
        return false;
    }

    if (!phonePattern.test(value)) {
        setError(phoneInput, "Enter 10-11 digits only");
        return false;
    }

    setSuccess(phoneInput);
    return true;
}

// Validate Bio Field
function validateBio() {

    const value = bioInput.value.trim();

    if (value === "") {
        setError(bioInput, "Bio is required");
        return false;
    }

    if (value.length < 20) {
        setError(
            bioInput,
            "Bio must contain at least 20 characters"
        );
        return false;
    }

    setSuccess(bioInput);
    return true;
}

// Handle Form Submission
form.addEventListener("submit", async function (e) {

    // Prevent Page Refresh
    e.preventDefault();

    // Validate All Fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isBioValid = validateBio();

    // Proceed Only If All Fields Are Valid
    if (
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isBioValid
    ) {

        // Create User Data Object
        const userData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            bio: bioInput.value
        };

        try {

            // Send Data to Mock API
            const response = await fetch(
                "https://jsonplaceholder.typicode.com/posts",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            // Show Success Message If Request Succeeds
            if (response.ok) {

                successMessage.style.display = "block";

                // Reset Form Fields
                form.reset();

                // Remove Success Styles
                document
                    .querySelectorAll("input, textarea")
                    .forEach(field => {
                        field.classList.remove(
                            "input-success"
                        );
                    });

                // Hide Success Message After 4 Seconds
                setTimeout(() => {
                    successMessage.style.display =
                        "none";
                }, 4000);
            }

        } catch (error) {

            // Display Error Message If Request Fails
            alert(
                "Something went wrong. Please try again."
            );
        }
    }
});