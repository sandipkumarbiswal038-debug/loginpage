const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");

const showRegister = document.getElementById("showRegister");
const showLogin = document.getElementById("showLogin");


// -------------------------
// SHOW REGISTER
// -------------------------

showRegister.addEventListener("click", function () {

    loginBox.classList.add("hidden");

    registerBox.classList.remove("hidden");

});


// -------------------------
// SHOW LOGIN
// -------------------------

showLogin.addEventListener("click", function () {

    registerBox.classList.add("hidden");

    loginBox.classList.remove("hidden");

});


// -------------------------
// REGISTER
// -------------------------

const registerForm =
    document.getElementById("registerForm");

registerForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name =
        document.getElementById("registerName").value.trim();

    const email =
        document.getElementById("registerEmail").value.trim();

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    const message =
        document.getElementById("registerMessage");


    // Password validation

    if (password.length < 6) {

        message.textContent =
            "Password must be at least 6 characters.";

        message.className = "error";

        return;
    }


    // Confirm password

    if (password !== confirmPassword) {

        message.textContent =
            "Passwords do not match.";

        message.className = "error";

        return;
    }


    // Check existing user

    const existingUser =
        JSON.parse(localStorage.getItem("user"));


    if (existingUser && existingUser.email === email) {

        message.textContent =
            "This email is already registered.";

        message.className = "error";

        return;
    }


    // Save user

    const user = {

        name: name,

        email: email,

        password: password

    };


    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );


    message.textContent =
        "Registration successful!";

    message.className = "success";


    registerForm.reset();


    // Go to login

    setTimeout(function () {

        registerBox.classList.add("hidden");

        loginBox.classList.remove("hidden");

        message.textContent = "";

    }, 1500);

});


// -------------------------
// LOGIN
// -------------------------

const loginForm =
    document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email =
        document.getElementById("loginEmail").value.trim();

    const password =
        document.getElementById("loginPassword").value;

    const message =
        document.getElementById("loginMessage");


    // Get registered user

    const user =
        JSON.parse(localStorage.getItem("user"));


    // No user

    if (!user) {

        message.textContent =
            "No account found. Please register first.";

        message.className = "error";

        return;
    }


    // Check login

    if (
        user.email === email &&
        user.password === password
    ) {

        message.textContent =
            "Login successful! Welcome " + user.name;

        message.className = "success";

    } else {

        message.textContent =
            "Invalid email or password.";

        message.className = "error";

    }

});