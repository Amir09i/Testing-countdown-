// Estimated testing start: December 7, 2026 at 8:00 PM (UTC+3).
// Update this date if the testing schedule changes.
const testingStart = new Date("2026-12-07T20:00:00+03:00").getTime();

const units = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const statusText = document.getElementById("status");

function pad(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const remaining = testingStart - Date.now();

  if (remaining <= 0) {
    Object.values(units).forEach(element => element.textContent = "00");
    statusText.textContent = "TESTING START TIME";
    return;
  }

  const time = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };

  Object.keys(units).forEach(unit => {
    units[unit].textContent = pad(time[unit]);
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
