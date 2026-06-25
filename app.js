const input = document.querySelector(".chat-input input");
const button = document.querySelector(".chat-input button");
const chatBox = document.querySelector(".chat-box");

async function sendMessage() {

const text = input.value.trim();

if (!text) return;

const userMessage = document.createElement("div");
userMessage.classList.add("message", "user");
userMessage.innerText = text;
chatBox.appendChild(userMessage);

input.value = "";

const loading = document.createElement("div");
loading.classList.add("message", "ai");
loading.innerText = "🤖 Thinking...";
chatBox.appendChild(loading);

chatBox.scrollTop = chatBox.scrollHeight;

try {

const response = await fetch("/api/chat", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
message: text
})
});

const data = await response.json();

loading.innerText = data.reply || "No response";

} catch (error) {

loading.innerText =
"❌ Error connecting to Gemini AI.";

}

chatBox.scrollTop = chatBox.scrollHeight;

}

button.addEventListener("click", sendMessage);

input.addEventListener("keypress", (e) => {

if (e.key === "Enter") {
sendMessage();
}

});
