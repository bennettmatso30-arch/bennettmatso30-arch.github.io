const START_MMR = 500;

let player = { name: "User", mmr: START_MMR, peak: START_MMR };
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

function setMessage(text) {
    document.getElementById("message").textContent = text;
}

function getAmount() {
    let amount = Number(document.getElementById("amount").value);
    if (!Number.isInteger(amount) || amount < 1) {
        return 0;
    }
    return amount;
}

function recalculatePeak() {
    let running = START_MMR;
    let peak = START_MMR;
    for (let i = 0; i < matchHistory.length; i++) {
        running = running + matchHistory[i].change;
        if (running > peak) {
            peak = running;
        }
    }
    player.peak = peak;
}

function recordMatch(result, amount) {
    if (amount === 0) {
        setMessage("Enter a whole number of points, 1 or more.");
        return;
    }

    let oldRank = getRankName(player.mmr);
    let oldMmr = player.mmr;
    let newMmr = oldMmr;

    if (result === "win") {
        newMmr = oldMmr + amount;
    } else {
        newMmr = oldMmr - amount;
    }

    let message = "";
    if (newMmr < 0) {
        newMmr = 0;
        message = "MMR can't go below 0.";
    }

    player.mmr = newMmr;
    matchHistory.push({ result: result, change: newMmr - oldMmr });

    if (player.mmr > player.peak) {
        player.peak = player.mmr;
    }

    let newRank = getRankName(player.mmr);
    if (newRank !== oldRank) {
        if (result === "win") {
            message = "Rank up! Welcome to " + newRank + "!";
        } else {
            message = "You dropped to " + newRank + ".";
        }
    }

    setMessage(message);
    showStats();
}

function showStats() {
    document.getElementById("player-name").textContent = player.name;
    document.getElementById("mmr").textContent = player.mmr;
    document.getElementById("peak").textContent = player.peak;
    document.getElementById("rank").textContent = getRankName(player.mmr);

    let list = document.getElementById("history");
    list.innerHTML = "";
    let wins = 0;

    for (let i = 0; i < matchHistory.length; i++) {
        let sign = "";
        if (matchHistory[i].change > 0) {
            sign = "+";
        }
        let item = document.createElement("li");
        item.textContent = matchHistory[i].result + " (" + sign + matchHistory[i].change + ")";
        list.appendChild(item);
        if (matchHistory[i].result === "win") {
            wins = wins + 1;
        }
    }

    let winRate = 0;
    if (matchHistory.length > 0) {
        winRate = Math.round((wins / matchHistory.length) * 100);
    }
    document.getElementById("win-rate").textContent = winRate + "%";
}

document.getElementById("win-button").addEventListener("click", function () {
    recordMatch("win", getAmount());
});

document.getElementById("loss-button").addEventListener("click", function () {
    recordMatch("loss", getAmount());
});

document.getElementById("undo-button").addEventListener("click", function () {
    if (matchHistory.length === 0) {
        setMessage("No matches to remove.");
        return;
    }
    let last = matchHistory.pop();
    player.mmr = player.mmr - last.change;
    recalculatePeak();
    setMessage("");
    showStats();
});

document.getElementById("reset-button").addEventListener("click", function () {
    player.mmr = START_MMR;
    player.peak = START_MMR;
    matchHistory = [];
    setMessage("Tracker reset.");
    showStats();
});

showStats();