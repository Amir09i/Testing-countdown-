// No official start time has been announced.
// Until then, the countdown targets 00:00 on January 16, 2027 in each visitor's local time.
const testingStart = new Date(2027, 0, 16, 0, 0, 0).getTime();
const ids = ["days", "hours", "minutes", "seconds"];

function updateCountdown() {
  const remaining = testingStart - Date.now();
  if (remaining <= 0) {
    ids.forEach(id => document.getElementById(id).textContent = "00");
    document.getElementById("note").textContent =
      "The scheduled testing date has arrived. Check official Harekat 2 channels for updates.";
    return;
  }

  const values = [
    Math.floor(remaining / 86400000),
    Math.floor((remaining % 86400000) / 3600000),
    Math.floor((remaining % 3600000) / 60000),
    Math.floor((remaining % 60000) / 1000)
  ];

  ids.forEach((id, index) => {
    document.getElementById(id).textContent = String(values[index]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);
