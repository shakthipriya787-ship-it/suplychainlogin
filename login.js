function login() {

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let user = JSON.parse(localStorage.getItem("user"));

    if(!user){
        alert("No account found");
        return;
    }

    if(email === user.email && password === user.password){
        localStorage.setItem("loggedIn","true");

        if(user.role === "admin"){
            window.location.href = "admin-dashboard.html";
        } else if(user.role === "user"){
            window.location.href = "user-dashboard.html";
        } else {
            window.location.href = "dashboard.html";
        }

    } else {
        alert("Invalid Login Credentials");
    }
}