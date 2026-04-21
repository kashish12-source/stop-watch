//  DIGITAL CLOCK
function updateClock() {
  let now = new Date();

  let hours = String(now.getHours()).padStart(2, '0');
  let minutes = String(now.getMinutes()).padStart(2, '0');
  let seconds = String(now.getSeconds()).padStart(2, '0');

  document.getElementById("clock").innerText =
    `${hours}:${minutes}:${seconds}`;
}

// update every second
setInterval(updateClock, 1000);


//  STOPWATCH
let timer = null;
let seconds = 0;

function start() {
  if (timer !== null) return;

  timer = setInterval(() => {
    seconds++;

    let hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
    let mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
    let secs = String(seconds % 60).padStart(2, '0');

    document.getElementById("stopwatch").innerText =
      `${hrs}:${mins}:${secs}`;
  }, 1000);
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  stop();
  seconds = 0;
  document.getElementById("stopwatch").innerText = "00:00:00";
}