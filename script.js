const signupForm = document.getElementById("signupForm");
const toast = document.getElementById("toast");

function showToast(message, type) {
    toast.innerText = message;
    toast.className = "";
    toast.classList.add(type);
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

const togglePassword = document.querySelector(".toggle-password");
const passwordInput = document.getElementById("password");

togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        passwordInput.type = "password";
        togglePassword.classList.replace("fa-eye-slash", "fa-eye");
    }
});

const toggleConfirm = document.querySelector(".toggle-confirm");
const confirmInput = document.getElementById("confirmPassword");

toggleConfirm.addEventListener("click", () => {
    if (confirmInput.type === "password") {
        confirmInput.type = "text";
        toggleConfirm.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        confirmInput.type = "password";
        toggleConfirm.classList.replace("fa-eye-slash", "fa-eye");
    }
});

signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (!name) {
        showToast("Please Enter Your Name", "warning");
        return;
    }

    if (!email) {
        showToast("Please Enter Email Address", "warning");
        return;
    }

    if (!password) {
        showToast("Please Enter Password", "warning");
        return;
    }

    if (password.length < 6) {
        showToast("Password Must Be At Least 6 Characters", "error");
        return;
    }

    if (password !== confirmPassword) {
        showToast("Passwords Do Not Match", "error");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {
        showToast("Email Already Registered", "warning");
        return;
    }

    users.push({
        name,
        email,
        password
    });

    localStorage.setItem("users", JSON.stringify(users));

    showToast("Account Created Successfully 🎉", "success");

    signupForm.reset();

    setTimeout(() => {
        window.location.href = "login.html";
    }, 2000);
});