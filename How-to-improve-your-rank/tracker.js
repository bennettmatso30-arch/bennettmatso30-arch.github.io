let mmr = 500;
let matchHistory = [];

let ranks = [
    { name: "Bronze", min: 0 },
    { name: "Silver", min: 300 },
    { name: "Gold", min: 600 },
    { name: "Platinum", min: 900 },
    { name: "Diamond", min: 1200 },
    { name: "Champion", min: 1500 },
    { name: "Grand Champion", min: 1800 },
    { name: "Supersonic Legend", min: 2100 }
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

function showStats() {
    document.getElementById("mmr").textContent = mmr;
    document.getElementById("rank").textContent = getRankName(mmr);

    let list = document.getElementById("history");
    list.innerHTML = "";
    let wins = 0;

    for (let i = 0; i < matchHistory.length; i++) {
        let item = document.createElement("li");
        item.textContent = matchHistory[i];
        list.appendChild(item);
        if (matchHistory[i] === "win") {
            wins = wins + 1;
        }
    }

    let winRate = 0;
    if (matchHistory.length > 0) {
        winRate = Math.round((wins / matchHistory.length) * 100);
    }
    document.getElementById("win-rate").textContent = winRate + "%";
}

function setMessage(text) {
    document.getElementById("message").textContent = text;
}

function recordWin() {
    mmr = mmr + 25;
    matchHistory.push("win")
    setMessage("");
    showStats();
}

function recordLoss() {
    mmr = mmr - 25;
    if (mmr < 0) {
        mmr = 0;
        setMessage("MMR can't go below 0.")
    } else {
        setMessage("");
    }
    matchHistory.push("loss");
    showStats();
}

document.getElementById("win-button").addEventListener("click", recordWin);
document.getElementById("loss-button").addEventListener("click", recordLoss);

showStats();