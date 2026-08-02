const user = JSON.parse(localStorage.getItem("studysyncUser"));

if (user) {

    document.getElementById("welcome").innerHTML =
    `Hello, ${user.name} 👋`;

}

function logout(){

    window.location.href = "login.html";

}