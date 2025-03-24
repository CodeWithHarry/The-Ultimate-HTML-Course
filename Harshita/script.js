document.getElementById("searchBtn").addEventListener("click", function () {
    let query = document.getElementById("search").value;
    alert("Searching for: " + query);
});

function togglePopup() {
    let popup = document.getElementById("popup");
    popup.style.display = (popup.style.display === "block") ? "none" : "block";
}

document.addEventListener("click", function (event) {
    let popup = document.getElementById("popup");
    let icon = document.querySelector(".popup-icon");

    if (!popup.contains(event.target) && !icon.contains(event.target)) {
        popup.style.display = "none";
    }
});

const images = ["sc1.png", "sc2.png", "sc3.png"];
const quotes = [
    "Unleash Your Potential – Explore, Innovate, Connect!",
    "Hack, Build, and Create the Future!",
    "Join, Collaborate, and Succeed in Every Event!"
];

let index = 0;

function nextSlide() {
    index = (index + 1) % images.length;

    let landingDiv = document.querySelector(".landing");
    landingDiv.style.transform = "translateX(-100%)";

    setTimeout(() => {
        document.getElementById("sc1").src = images[index];
        document.getElementById("quote-text").innerText = quotes[index];
        landingDiv.style.transition = "none";
        landingDiv.style.transform = "translateX(100%)";

        setTimeout(() => {
            landingDiv.style.transition = "transform 0.8s ease-in-out";
            landingDiv.style.transform = "translateX(0)";
        }, 50);
    }, 800);
}
