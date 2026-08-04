const input = document.getElementById("userNameInput");
const save = document.getElementById("saveSettings");

if (input && save) {

    let user = JSON.parse(localStorage.getItem("currentUser")) || {};

    input.value = user.name || "";

    save.addEventListener("click", () => {

        user.name = input.value.trim();

        localStorage.setItem(
             "currentUser",
            JSON.stringify(user)
        );

        alert("Settings Saved!");

    });

}