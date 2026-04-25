const chatLog = document.getElementById("chatLog");
const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const typingIndicator = document.getElementById("typingIndicator");
const themeToggle = document.getElementById("themeToggle");

function createMessageBubble(text, role) {
  const bubble = document.createElement("div");
  bubble.className = `message ${role}`;
  bubble.textContent = text;
  return bubble;
}

function showTyping(show) {
  typingIndicator.classList.toggle("hidden", !show);
}

function scrollToBottom() {
  chatLog.scrollTop = chatLog.scrollHeight;
}

async function fetchHistory() {
  try {
    const response = await fetch("/history");
    if (!response.ok) throw new Error("History load failed");
    const data = await response.json();
    data.messages.forEach((item) => {
      const role = item.role === "assistant" ? "bot" : "user";
      chatLog.appendChild(createMessageBubble(item.content, role));
    });
    scrollToBottom();
  } catch (error) {
    console.warn(error);
  }
}

async function sendMessage(message) {
  showTyping(true);
  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const result = await response.json();
    if (!response.ok) {
      throw new Error(result.error || "Server error");
    }

    const botBubble = createMessageBubble(result.answer, "bot");
    chatLog.appendChild(botBubble);
  } catch (err) {
    const errorBubble = createMessageBubble(`Error: ${err.message}`, "error");
    chatLog.appendChild(errorBubble);
  } finally {
    showTyping(false);
    scrollToBottom();
  }
}

function getStoredTheme() {
  return localStorage.getItem("theme") || "light";
}

function updateTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", theme);
}

chatForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;
  chatLog.appendChild(createMessageBubble(message, "user"));
  messageInput.value = "";
  scrollToBottom();
  await sendMessage(message);
});

themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
  updateTheme(nextTheme);
});

window.addEventListener("DOMContentLoaded", () => {
  updateTheme(getStoredTheme());
  fetchHistory();
});
