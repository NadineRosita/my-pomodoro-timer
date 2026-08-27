const FOCUS_TIME = 25*60;
const SHORT_BREAK_TIME = 5*60 ;
const LONG_BREAK_TIME = 15*60 ;

let timeLeft = FOCUS_TIME;
let timerInterval = null;

let currentMode = "focus";

let completedPomodoros = 0;


const timerDisplay = document.getElementById("timer");

const pomodoroCount = document.getElementById("pomodoro-count");
const pomodoroDots = pomodoroCount.querySelectorAll("span");

const startButton = document.getElementById("start-button");
const pauseButton = document.getElementById("pause-button");
const resetButton = document.getElementById("reset-button");

const modeDisplay = document.getElementById("mode");

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    const formattedTime =
        `${minutes}:${String(seconds).padStart(2, "0")}`;

    timerDisplay.textContent = formattedTime;
}


function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    timerInterval = setInterval(() => {

    timeLeft--;

    updateTimer();

    if (timeLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;

        switchMode();
        startTimer();
    }

}, 1000);
}


function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;
}


function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    currentMode = "focus";
    timeLeft = FOCUS_TIME;
    completedPomodoros = 0;

    modeDisplay.textContent = "Focus";

    updateTimer();
    updatePomodoroDisplay();
}


startButton.addEventListener("click", startTimer);

pauseButton.addEventListener("click", pauseTimer);

resetButton.addEventListener("click", resetTimer);


updateTimer();

function switchMode() {

    if (currentMode === "focus") {

        completedPomodoros++;

        updatePomodoroDisplay();

        if (completedPomodoros % 4 === 0) {

            currentMode = "longBreak";
            timeLeft = LONG_BREAK_TIME;

            modeDisplay.textContent = "Long Break";

        } else {

            currentMode = "shortBreak";
            timeLeft = SHORT_BREAK_TIME;

            modeDisplay.textContent = "Short Break";
        }

    } else {

        currentMode = "focus";
        timeLeft = FOCUS_TIME;

        modeDisplay.textContent = "Focus";
    }

    updateTimer();
}

function updatePomodoroDisplay() {

    pomodoroDots.forEach((dot, index) => {

        if (index < completedPomodoros) {
            dot.textContent = "●";
        } else {
            dot.textContent = "○";
        }

    });

}