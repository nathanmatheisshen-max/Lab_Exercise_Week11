const loginForm = document.querySelector('form');

loginForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    if (email === "staff@mail.com" && password === "114514") {
        alert("login success!!!");
        window.location.href = "welcome.html";
    } else {
        alert("that something wrong...")
    }
});