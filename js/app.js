const button = document.getElementById("themeBtn");

button.addEventListener("click", changeTheme);

function changeTheme() {
    document.body.classList.toggle("dark");
}