let count = 0;

function increaseCount() {
    count = count + 5;
    document.getElementById("counter").textContent = count;
}

function resetCount() {
    count = 0;
    document.getElementById("counter").textContent = count;
}