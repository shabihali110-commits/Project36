window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendMilliseconds = document.getElementById("milliseconds");
    var appendSeconds = document.getElementById("seconds");
    var Start = document.getElementById("start");
    var Stop = document.getElementById("stop");
    var Reset = document.getElementById("reset");
    var Interval;
    Start.onclick = function () {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    }
    Stop.onclick = function () {   
        clearInterval(Interval);
    }
    Reset.onclick = function () {
        clearInterval(Interval);
        milliseconds = 0;
        seconds = 0
        appendMilliseconds.innerHTML = milliseconds;
        appendSeconds.innerHTML = seconds;
    }
    function startTimer() {
        milliseconds++;
        if (milliseconds <= 9) {
            appendMilliseconds.innerHTML = "0" + milliseconds
        }
        if (milliseconds > 9) {
            appendMilliseconds.innerHTML = milliseconds;
        }
        if (milliseconds > 99) {
            seconds++;
            appendSeconds.innerHTML = seconds;
            milliseconds = 0;
            appendMilliseconds.innerHTML = "00";
        }
        if (seconds > 9) {
            appendSeconds.innerHTML = seconds
        }
    }
}