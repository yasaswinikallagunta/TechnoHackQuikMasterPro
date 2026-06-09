const loginForm = document.getElementById("loginForm");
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

const toggleBtn = document.querySelector(".login-toggle");
const loginPassword = document.getElementById("loginPassword");

toggleBtn.addEventListener("click", () => {
    if (loginPassword.type === "password") {
        loginPassword.type = "text";
        toggleBtn.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        loginPassword.type = "password";
        toggleBtn.classList.replace("fa-eye-slash", "fa-eye");
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.email === email);

    if (!user) {
        showToast("Account Not Found ❌", "error");
        return;
    }

    if (user.password !== password) {
        showToast("Incorrect Password ❌", "error");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    showToast(`Welcome ${user.name} 🎉`, "success");

    setTimeout(() => {
        window.location.href = "dashboard.html";
    }, 2000);
});