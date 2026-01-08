const input = document.getElementById("messageInput");
const messages = document.getElementById("messages");
const typingIndicator = document.getElementById("typingIndicator");

let typingTimeout;


input.addEventListener("input", () => {
    typingIndicator.style.display = "flex";

    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        typingIndicator.style.display = "none";
    }, 1200);
});


function sendMessage() {
    const messageText = input.value.trim();
    if (messageText === "") return;

    addMessage(messageText, "sent");
    input.value = "";
    typingIndicator.style.display = "none";

    
    setTimeout(showJessicaTyping, 800);
}


function addMessage(text, type) {
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message", type);

    const bubble = document.createElement("span");
    bubble.classList.add("bubble");
    bubble.textContent = text;

    messageDiv.appendChild(bubble);
    messages.appendChild(messageDiv);

    messages.scrollTop = messages.scrollHeight;
}


function showJessicaTyping() {
    typingIndicator.style.display = "flex";
    typingIndicator.querySelector("small").textContent = "Jessica is typing...";

    setTimeout(sendJessicaReply, 1500);
}


function sendJessicaReply() {
    typingIndicator.style.display = "none";

    const replies = [
        "I'm doing great 😊",
        "That sounds nice!",
        "Really? Tell me more 👀",
        "Haha 😂",
        "I agree with you 👍",
        "That's interesting!",
        "Sure, no problem 💬",
        "Wow 😮"
    ];

    const randomReply =
        replies[Math.floor(Math.random() * replies.length)];

    addMessage(randomReply, "received");
}
