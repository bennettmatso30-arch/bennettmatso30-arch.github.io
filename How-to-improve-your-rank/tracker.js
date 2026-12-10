let mmr = 500;

let ranks = [
    { name: "Bronze", min: 0 },
    { name: "Silver", min: 300 },
    { name: "Gold", min: 600 },
    { name: "Platinum", min: 900 },
    { name: "Diamond", min: 1200 }
];

function getRankName(points) {
    let current = ranks[0].name;
    for (let i = 0; i < ranks.length; i++) {
        if (points >= ranks[i].min) {
            current = ranks[i].name;
        }
    }
    return current;
}

function showMmr() {
    document.getElementById("mmr").textContent = mmr;
    document.getElementById("rank").textContent = getRankName(mmr);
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