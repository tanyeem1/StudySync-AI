// ====================================
// StudySync AI Authentication
// ====================================

// ---------- SHOW / HIDE PASSWORD ----------

function togglePassword(inputId, iconId) {

    const input = document.getElementById(inputId);

    if (!input) return;

    if (input.type === "password") {
        input.type = "text";
    } else {
        input.type = "password";
    }

}

// Login Page
const loginEye = document.getElementById("toggleLoginPassword");

if (loginEye) {

    loginEye.addEventListener("click", function () {

        togglePassword("loginPassword");

    });

}

// Signup Page
const signupEye = document.getElementById("toggleSignupPassword");

if (signupEye) {

    signupEye.addEventListener("click", function () {

        togglePassword("signupPassword");

    });

}

const confirmEye = document.getElementById("toggleConfirmPassword");

if (confirmEye) {

    confirmEye.addEventListener("click", function () {

        togglePassword("confirmPassword");

    });

}

// ====================================
// SIGNUP
// ====================================

const signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("signupName").value.trim();

        const email = document.getElementById("signupEmail").value.trim();

        const password = document.getElementById("signupPassword").value;

        const confirm = document.getElementById("confirmPassword").value;

        if (
            name === "" ||
            email === "" ||
            password === "" ||
            confirm === ""
        ) {

            alert("Please fill all fields.");

            return;

        }

        if (password !== confirm) {

            alert("Passwords do not match.");

            return;

        }

        const user = {

            name,

            email,

            password

        };

        localStorage.setItem(
            "studysyncUser",
            JSON.stringify(user)
        );

        alert("Account created successfully!");

        window.location.href = "login.html";

    });

}

// ====================================
// LOGIN
// ====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        const user = JSON.parse(
            localStorage.getItem("studysyncUser")
        );

        if (!user) {

            alert("No account found.");

            return;

        }

        if (
            email === user.email &&
            password === user.password
        ) {

           localStorage.setItem("loggedIn", "true");

// Save current logged-in user
localStorage.setItem(
    "currentUser",
    JSON.stringify(user)
);

alert("Login Successful!");

window.location.href = "dashboard.html";

        } else {

            alert("Invalid Email or Password.");

        }

    });

}

// ====================================
// LOGOUT
// ====================================

function logout() {

   localStorage.removeItem("loggedIn");
localStorage.removeItem("currentUser");

    window.location.href = "../index.html";

}
// Logout
const logoutBtn = document.querySelector(".logout-btn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        window.location.href = "login.html";

    });


}