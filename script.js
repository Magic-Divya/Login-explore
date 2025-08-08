function loginWithGoogle() {
    alert("Google Login Successful!");
    window.location.href = "fun.html";
}

function loginWithEmail() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email && password) {
        alert("Login Successful!");
        window.location.href = "fun.html";
    } else {
        alert("Please enter both email and password.");
    }
}
