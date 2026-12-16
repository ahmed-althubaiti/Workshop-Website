const myButton = document.getElementById("my-button")

function toggleDarkMode() {
    document.body.classList.toggle("dark"); 
}

myButton.addEventListener("click", toggleDarkMode)