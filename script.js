// =====================
// "Click Me" Message
// =====================
const button = document.querySelector("button");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "I just changed this text using JavaScript! 🚀";
    message.style.color = "green";
    message.style.fontSize = "24px";
});

// =====================
// Counter with Colors
// =====================
const counter = document.getElementById("counter");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");

// Initial count
let count = 0;

// Function to update number AND color
function updateCounter() {
    counter.textContent = count;

    if (count > 0) {
        counter.style.color = "green";   // Positive → Green
    } else if (count < 0) {
        counter.style.color = "red";     // Negative → Red
    } else {
        counter.style.color = "black";   // Zero → Black
    }
}

// Event listeners for + and - buttons
increaseBtn.addEventListener("click", function() {
    count++;
    updateCounter();
});

decreaseBtn.addEventListener("click", function() {
    count--;
    updateCounter();
});

// Initial display
updateCounter();