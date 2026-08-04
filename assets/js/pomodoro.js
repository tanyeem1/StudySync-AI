const timer = document.querySelector(".timer");
const startBtn = document.querySelector(".start-btn");

let time = 25 * 60;
let interval = null;
let running = false;

function updateTimer() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    timer.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

startBtn.addEventListener("click", () => {

    if (running) {

        clearInterval(interval);

        running = false;

        startBtn.textContent = "Start Focus";

        return;
    }

    running = true;

    startBtn.textContent = "Pause";

    interval = setInterval(() => {

        if (time > 0) {

            time--;

            updateTimer();

        } else {

            clearInterval(interval);

            alert("Pomodoro Finished!");

            running = false;

            startBtn.textContent = "Start Focus";

            time = 25 * 60;

            updateTimer();

        }

    }, 1000);

});

updateTimer();