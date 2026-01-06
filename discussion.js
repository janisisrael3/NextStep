let messages = JSON.parse(localStorage.getItem("messages")) || [];

function render() {
  const box = document.getElementById("messages");
  box.innerHTML = "";
  messages.forEach(m => {
    box.innerHTML += `<p><b>${m.name}</b> : ${m.text}</p>`;
  });
}

function sendMessage() {
  const name = document.getElementById("name").value;
  const text = document.getElementById("message").value;
  if (!name || !text) return;

  messages.push({name, text});
  localStorage.setItem("messages", JSON.stringify(messages));
  document.getElementById("message").value = "";
  render();
}

render();
