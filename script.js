let history = [];

function sendMessage() {
  let input = document.getElementById("user-input");
  let message = input.value;

  if (message === "") return;

  addMessage("user", message);

  history.push(message);

  let response = generateResponse(message);

  setTimeout(() => {
    addMessage("bot", response);
  }, 500);

  input.value = "";
}

function addMessage(sender, text) {
  let chatBox = document.getElementById("chat-box");
  let msg = document.createElement("div");

  msg.className = sender;
  msg.innerText = text;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function generateResponse(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("antigravity")) {
    return "Antigravity means opposing gravity. Imagine a ball going up instead of falling down 🚀";
  }

  if (msg.includes("math")) {
    return "Let's solve step by step: First understand the formula, then apply values.";
  }

  return "I am your AI tutor 🤖. Ask me anything!";
}
