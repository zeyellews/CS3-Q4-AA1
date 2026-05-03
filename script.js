function validateForm() {

    // CLEAR ALL ERRORS
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("modeError").innerHTML = "";
    document.getElementById("topicError").innerHTML = "";
    document.getElementById("hoursError").innerHTML = "";
    document.getElementById("successMsg").innerHTML = "";

    let isValid = true;

    // ================= PERSONAL INFORMATION =================
    let name = document.getElementById("fullname").value;
    if (name === "") {
        document.getElementById("nameError").innerHTML = "Full name is required.";
        isValid = false;
    }

    let birth = document.getElementById("birthdate").value;
    if (birth === "") {
        document.getElementById("birthError").innerHTML = "Birthdate is required.";
        isValid = false;
    }

    let sex = document.getElementsByName("sex");
    let sexChecked = false;
    for (let i = 0; i < sex.length; i++) {
        if (sex[i].checked) {
            sexChecked = true;
        }
    }
    if (!sexChecked) {
        document.getElementById("sexError").innerHTML = "Please select your sex.";
        isValid = false;
    }

    let email = document.getElementById("email").value;
    if (email === "" || !email.includes("@")) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        isValid = false;
    }

    // ================= ACCOUNT DETAILS =================
    let username = document.getElementById("username").value;
    if (username === "") {
        document.getElementById("userError").innerHTML = "Username is required.";
        isValid = false;
    }

    let password = document.getElementById("password").value;
    if (password.length < 6) {
        document.getElementById("passError").innerHTML = "Password must be at least 6 characters.";
        isValid = false;
    }

    let confirmPassword = document.getElementById("confirmPassword").value;
    if (confirmPassword !== password || confirmPassword === "") {
        document.getElementById("confirmError").innerHTML = "Passwords do not match.";
        isValid = false;
    }

    // ================= TOPIC QUESTIONS =================
    let mode = document.getElementById("mode").value;
    if (mode === "") {
        document.getElementById("modeError").innerHTML = "Please choose a learning mode.";
        isValid = false;
    }

    let topics = document.getElementsByName("topics");
    let topicChecked = false;
    for (let i = 0; i < topics.length; i++) {
        if (topics[i].checked) {
            topicChecked = true;
        }
    }
    if (!topicChecked) {
        document.getElementById("topicError").innerHTML = "Select at least one topic.";
        isValid = false;
    }

    let hours = document.getElementById("hours").value;
    if (hours === "" || hours <= 0) {
        document.getElementById("hoursError").innerHTML = "Enter valid study hours.";
        isValid = false;
    }

    // SUCCESS MESSAGE
    if (isValid) {
        document.getElementById("successMsg").innerHTML = "Signup successful! Welcome to accessible education.";
    }

    return isValid;
}