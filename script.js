 let min = 0, sec = 0, ms = 0;
let timer;
let running = false;

const display = document.getElementById("display");
const startStop = document.getElementById("startStop");
const lapBtn = document.getElementById("lap");
const resetBtn = document.getElementById("reset");
const lapsList = document.getElementById("laps");

function updateDisplay() {
    let m = min < 10 ? "0" + min : min;
    let s = sec < 10 ? "0" + sec : sec;
    let msShow = ms < 10 ? "0" + ms : ms;

    display.innerHTML = `${m}:${s}:${msShow}`;
}

function startTimer() {
    timer = setInterval(() => {
        ms++;
        if (ms === 100) {
            ms = 0;
            sec++;
        }
        if (sec === 60) {
            sec = 0;
            min++;
        }
        updateDisplay();
    }, 10);
}

startStop.addEventListener("click", () => {
    if (!running) {
        startTimer();
        running = true;
        startStop.innerText = "Pause";
        startStop.classList.remove("start");
    } else {
        clearInterval(timer);
        running = false;
        startStop.innerText = "Start";
        startStop.classList.add("start");
    }
});

lapBtn.addEventListener("click", () => {
    if (!running) return;

    let li = document.createElement("li");
    li.innerText = display.innerHTML;
    lapsList.appendChild(li);
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    running = false;
    min = sec = ms = 0;
    updateDisplay();
    startStop.innerText = "Start";
    lapsList.innerHTML = "";
});

updateDisplay();
