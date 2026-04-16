let count = 0;

function changeText() {
  count++;

  const msg = document.getElementById("msg");

  // Update main message
  msg.innerText = `🔄 Changes made: ${count}`;
  msg.style.color = "green";

  // Time generate
  const time = new Date().toLocaleTimeString();

  // Create history item
  const history = document.createElement("p");
  history.innerText = `Commit ${count} at ${time}`;

  // 👉 Get history box
  const historyBox = document.getElementById("historyBox");

  // 👉 Add latest commit on TOP (like Git log)
  historyBox.prepend(history);
}