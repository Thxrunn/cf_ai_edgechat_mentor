const chatbox = document.getElementById("chatbox");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send-btn");

let sessionId = localStorage.getItem("edgechat-session-id") || null;

function appendMessage(text, role) {
  const div = document.createElement("div");
  div.className = `message ${role}`;
  div.textContent = text;
  chatbox.appendChild(div);
  chatbox.scrollTop = chatbox.scrollHeight;
}

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  appendMessage(text, "user");
  input.value = "";
  input.focus();

  appendMessage("Thinking...", "bot");
  const thinkingBubble = chatbox.lastChild;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, message: text }),
    });

    const data = await res.json();

    if (!sessionId && data.sessionId) {
      sessionId = data.sessionId;
      localStorage.setItem("edgechat-session-id", sessionId);
    }

    thinkingBubble.remove();
    appendMessage(data.response || "Sorry, I couldn't generate a response.", "bot");
  } catch (err) {
    thinkingBubble.remove();
    appendMessage("Error contacting EdgeChat Mentor. Please try again.", "bot");
    console.error(err);
  }
}

sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});
