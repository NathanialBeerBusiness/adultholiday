const activities = {
  tease: [
    "Give a 90-second sensual shoulder and neck massage.",
    "Whisper three fantasies and let your partner pick one to discuss.",
    "Kiss slowly for two minutes with no hands.",
    "Use an ice cube on your partner's arms and chest for one minute.",
    "Give a teasing lap dance to your partner's favorite song."
  ],
  spicy: [
    "Blindfold your partner and kiss their body from neck to waist.",
    "Take turns giving oral attention for exactly 3 minutes each.",
    "Perform a strip tease while your partner can only watch.",
    "Guide your partner's hands and show exactly how you want to be touched.",
    "Choose a position and spend 5 minutes focused only on teasing."
  ],
  wild: [
    "Set a timer for 7 minutes and act out a fantasy scenario together.",
    "Try a new position you've both agreed to in advance.",
    "Use a toy you've both approved and take turns controlling the pace.",
    "Record a private voice note describing exactly what you want tonight.",
    "Create a mini challenge: one partner gives, one receives, then switch."
  ]
};

const boundaries = [
  "Safe word active",
  "Either partner can skip any turn",
  "No pressure or guilt",
  "Only pre-approved toys/acts",
  "Pause for check-ins"
];

const el = {
  partnerA: document.getElementById("partnerA"),
  partnerB: document.getElementById("partnerB"),
  rounds: document.getElementById("rounds"),
  intensity: document.getElementById("intensity"),
  startBtn: document.getElementById("startBtn"),
  nextBtn: document.getElementById("nextBtn"),
  skipBtn: document.getElementById("skipBtn"),
  resetBtn: document.getElementById("resetBtn"),
  turnTitle: document.getElementById("turnTitle"),
  actorText: document.getElementById("actorText"),
  activityText: document.getElementById("activityText"),
  roundText: document.getElementById("roundText"),
  resultCard: document.getElementById("resultCard"),
  boundaries: document.getElementById("boundaries")
};

let game = null;

function sample(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function renderBoundaries() {
  el.boundaries.innerHTML = "";
  boundaries.forEach((rule) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = rule;
    el.boundaries.appendChild(chip);
  });
}

function nextTurn(skip = false) {
  if (!game) return;

  if (game.currentRound >= game.maxRounds) {
    el.turnTitle.textContent = "Game Complete ✅";
    el.actorText.textContent = "Great communication = better connection.";
    el.activityText.textContent = "You finished all rounds.";
    el.roundText.textContent = `${game.maxRounds}/${game.maxRounds}`;
    el.nextBtn.disabled = true;
    el.skipBtn.disabled = true;
    return;
  }

  game.currentRound += 1;
  const actor = game.currentRound % 2 === 1 ? game.partnerA : game.partnerB;
  const receiver = actor === game.partnerA ? game.partnerB : game.partnerA;

  el.turnTitle.textContent = `Turn ${game.currentRound}`;
  el.actorText.textContent = `${actor}'s turn to lead. ${receiver} receives.`;
  el.activityText.textContent = skip
    ? "Skipped by consent. Click Next Turn for a new activity."
    : sample(activities[game.intensity]);
  el.roundText.textContent = `${game.currentRound}/${game.maxRounds}`;
  el.resultCard.hidden = false;
}

el.startBtn.addEventListener("click", () => {
  game = {
    partnerA: el.partnerA.value.trim() || "Partner A",
    partnerB: el.partnerB.value.trim() || "Partner B",
    maxRounds: Math.min(30, Math.max(1, Number(el.rounds.value) || 8)),
    intensity: el.intensity.value,
    currentRound: 0
  };

  el.nextBtn.disabled = false;
  el.skipBtn.disabled = false;
  nextTurn();
});

el.nextBtn.addEventListener("click", () => nextTurn());
el.skipBtn.addEventListener("click", () => nextTurn(true));

el.resetBtn.addEventListener("click", () => {
  game = null;
  el.resultCard.hidden = true;
  el.nextBtn.disabled = true;
  el.skipBtn.disabled = true;
});

renderBoundaries();
