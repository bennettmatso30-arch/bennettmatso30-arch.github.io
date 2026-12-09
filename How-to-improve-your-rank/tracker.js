let mmr = 500;

function showMmr() {
    document.getElementById("mmr").textContent = mmr;
}

function setMessage(text) {
    document.getElementById("message").textContent = text;
}

function recordWin() {
    mmr = mmr + 25;
    setMessage("");
    showMmr();
}

function recordLoss() {
    mmr = mmr - 25;
    if (mmr < 0) {
        mmr = 0;
        setMessage("MMR can't go below 0.")
    } else {
        setMessage("");
    }
    showMmr();
}

document.getElementById("win-button").addEventListener("click", recordWin);
document.getElementById("loss-button").addEventListener("click", recordLoss);

showMmr();