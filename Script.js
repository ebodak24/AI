let chatBox = document.getElementById("chat-box");
let userInput = document.getElementById("user-input");
let sendButton = document.getElementById("send-btn");

function addMessage (text, sender) {
    let messageElement = document.createElement("div");
    messageElement.className = `message-row ${sender}`;
    let avatarText = sender === "AI"? "AI": "You";
    messageElement.innerHTML = `<div class="message-content"> <div class="avatar">${avatarText}</div> <div class="text"></div> </div>`;
    messageElement.querySelector(".text").textContent = text;
    chatBox.appendChild(messageElement);
    return messageElement
}

async function sendMessage () {
    let prompt = userInput.value;
    addMessage(prompt, "User");
    userInput.value = "";
    let AIthinking = addMessage("AI is thinking", "AI");
    try {
        let response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`);
        let AIresponse = await response.text();
        chatBox.removeChild(AIthinking);
        addMessage(AIresponse, "AI");
    } catch (error) {
        console.log(error);
        chatBox.removeChild(AIthinking);
        addMessage("Sorry, error", "AI")
    }
}

sendButton.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        sendMessage()
    }
})