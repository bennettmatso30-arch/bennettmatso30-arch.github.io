let quickChats = [
    { group: "Information", text: "I got it!" },
    { group: "Information", text: "All yours!" },
    { group: "Information", text: "Incoming!" },
    { group: "Information", text: "Need boost!" },
    { group: "Information", text: "Defending..." },
    { group: "Compliments", text: "Nice shot!" },
    { group: "Compliments", text: "Great pass!" },
    { group: "Compliments", text: "Thanks!" },
    { group: "Compliments", text: "What a save!" },
    { group: "Reactions", text: "Close one!" },
    { group: "Reactions", text: "Wow!" },
    { group: "Reactions", text: "No way!" },
    { group: "Reactions", text: "OMG!" },
    { group: "Apologies", text: "Sorry!" },
    { group: "Apologies", text: "Whoops..." },
    { group: "Apologies", text: "No problem." },
    { group: "Apologies", text: "Oops!" }
];

let chatLog = [];

function getReply(text) {
    switch (text) {
        case "I got it!":
            return "Go for it, I'll cover the net.";
        case "All yours!":
            return "I'll take it!";
        case "Incoming!":
            return "I see it, watching the ball.";
        case "Need boost!":
            return "Heading to a boost pad.";
        case "Nice shot!":
            return "Thanks!";
        case "What a save!":
            return "That was close!";
        default:
            return "Got it.";
    }
}

function setChatMessage(text) {
    document.getElementById("chat-message").textContent = text;
}

function showChat() {
    let list = document.getElementById("chat-log");
    list.innerHTML = "";
    let sent = 0;

    for (let i = 0; i < chatLog.length; i++) {
        let item = document.createElement("li");
        item.textContent = chatLog[i].speaker + ": " + chatLog[i].text;
        list.appendChild(item);
        if (chatLog[i].speaker === "You") {
            sent = sent + 1;
        }
    }
    document.getElementById("chat-count").textContent = sent;
}

function sendMessage(text) {
    chatLog.push({ speaker: "You", text: text });
    chatLog.push({ speaker: "Teammate", text: getReply(text) });
    setChatMessage("");
    showChat();
}

function showButtons(group) {
    let box = document.getElementById("chat-buttons");
    box.innerHTML = "";

    for (let i = 0; i < quickChats.length; i++) {
        if (quickChats[i].group === group) {
            let message = quickChats[i].text;
            let button = document.createElement("button");
            button.textContent = message;
            button.addEventListener("click", function () {
                sendMessage(message);
            });
            box.appendChild(button);
        }
    }
}

document.getElementById("group-select").addEventListener("change", function () {
    showButtons(this.value);
});

document.getElementById("undo-chat").addEventListener("click", function () {
    if (chatLog.length < 2) {
        setChatMessage("No messages to remove.");
        return;
    }
    chatLog.pop();
    chatLog.pop();
    setChatMessage("");
    showChat();
});

document.getElementById("clear-chat").addEventListener("click", function () {
    chatLog = [];
    setChatMessage("Chat cleared.");
    showChat();
});

showButtons(document.getElementById("group-select").value);
showChat();