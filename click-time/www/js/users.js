document.addEventListener("DOMContentLoaded", () => {
    // Registro
    const registerBtn = document.getElementById("register-btn");

    registerBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const username = document.getElementById("reg-username").value;
        const email = document.getElementById("reg-email").value;
        const password = document.getElementById("reg-password").value;

        if (username && email && password) {
            const userData = {
                username: username,
                email: email,
                password: password
            };

            localStorage.setItem("userData", JSON.stringify(userData));

            alert("Registro exitoso");
        } else {
            alert("Por favor, completa todos los campos.");
        }
    });

    // Login
    const loginBtn = document.getElementById("login-btn");

    loginBtn.addEventListener("click", (e) => {
        e.preventDefault();

        const username = document.getElementById("login-username").value;
        const password = document.getElementById("login-password").value;

        const storedUser = JSON.parse(localStorage.getItem("userData"));

        if (storedUser && username === storedUser.username && password === storedUser.password) {
            alert("Inicio de sesión exitoso");
            // Redirigir al usuario a otra página (por ejemplo index.html)
            window.location.href = "recetas.html";
        } else {
            alert("Nombre de usuario o contraseña incorrectos");
        }
    });
});
