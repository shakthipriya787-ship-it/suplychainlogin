function signup() {

    let username = document.getElementById("username").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let role = document.getElementById("role").value;

    if(username === "" || email === "" || password === "" || role === ""){
        alert("Please fill all fields and select a role");
        return;
    }

    const user = {
        username: username,
        email: email,
        password: password,
        role: role // admin or user
    };

    localStorage.setItem("user", JSON.stringify(user));

   
    window.location.href = "login.html";
}