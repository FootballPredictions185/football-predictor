const matches = [
  { home: "Arsenal", away: "Chelsea", homeLast5Goals: 9, awayLast5Goals: 6, homeLast5Conceded: 4, awayLast5Conceded: 7 },
  { home: "Man City", away: "Liverpool", homeLast5Goals: 11, awayLast5Goals: 10, homeLast5Conceded: 5, awayLast5Conceded: 6 },
  { home: "Real Madrid", away: "Sevilla", homeLast5Goals: 12, awayLast5Goals: 5, homeLast5Conceded: 3, awayLast5Conceded: 9 },
  { home: "Barcelona", away: "Real Sociedad", homeLast5Goals: 10, awayLast5Goals: 7, homeLast5Conceded: 5, awayLast5Conceded: 6 },
  { home: "Inter Milan", away: "Juventus", homeLast5Goals: 8, awayLast5Goals: 7, homeLast5Conceded: 4, awayLast5Conceded: 5 },
  { home: "Bayern Munich", away: "Dortmund", homeLast5Goals: 14, awayLast5Goals: 9, homeLast5Conceded: 6, awayLast5Conceded: 8 },
  { home: "Man United", away: "Tottenham", homeLast5Goals: 7, awayLast5Goals: 8, homeLast5Conceded: 7, awayLast5Conceded: 7 },
  { home: "PSG", away: "Marseille", homeLast5Goals: 11, awayLast5Goals: 8, homeLast5Conceded: 4, awayLast5Conceded: 6 }
];

function predict(match) {
  const homeAttack = match.homeLast5Goals / 5;
  const awayAttack = match.awayLast5Goals / 5;
  const homeDefense = match.homeLast5Conceded / 5;
  const awayDefense = match.awayLast5Conceded / 5;
  const homeExpected = (homeAttack + awayDefense) / 2;
  const awayExpected = (awayAttack + homeDefense) / 2;
  const total = homeExpected + awayExpected;
  let homeWin = Math.round((homeExpected / total) * 60 + 10);
  let awayWin = Math.round((awayExpected / total) * 60 + 5);
  let draw = 100 - homeWin - awayWin;
  let best = homeWin > awayWin ? "Home Win - " + match.home : "Away Win - " + match.away;
  if (draw > homeWin && draw > awayWin) best = "Draw";
  let confidence = Math.max(homeWin, awayWin, draw);
  return { homeExpected, awayExpected, homeWin, draw, awayWin, best, confidence };
}

const todayEl = document.getElementById("today-date");
if (todayEl) todayEl.textContent = "Today's Predictions - " + new Date().toDateString();

const container = document.getElementById("matches");
if (container) container.innerHTML = "";

let bestBet = null;
let bestConfidence = 0;

matches.forEach(m => {
  const p = predict(m);
  if (p.confidence > bestConfidence) {
    bestConfidence = p.confidence;
    bestBet = { match: m, prediction: p };
  }
  const div = document.createElement("div");
  div.className = "match-card";
  div.innerHTML = `
    <h3>${m.home} vs ${m.away}</h3>
    <div class="score">Expected: ${p.homeExpected.toFixed(1)} - ${p.awayExpected.toFixed(1)}</div>
    <div class="probabilities">
      <div class="prob-box"><span>Home Win</span><strong>${p.homeWin}%</strong></div>
      <div class="prob-box"><span>Draw</span><strong>${p.draw}%</strong></div>
      <div class="prob-box"><span>Away Win</span><strong>${p.awayWin}%</strong></div>
    </div>
  `;
  if (container) container.appendChild(div);
});

const bestEl = document.getElementById("best-bet");
if (bestEl && bestBet) {
  bestEl.innerHTML = `
    <span class="best-label">⭐ BEST BET OF THE DAY</span>
    <h3>${bestBet.match.home} vs ${bestBet.match.away}</h3>
    <p>Tip: <strong>${bestBet.prediction.best}</strong> - Confidence: ${bestBet.prediction.confidence}%</p>
    <p>Expected Score: ${bestBet.prediction.homeExpected.toFixed(1)} - ${bestBet.prediction.awayExpected.toFixed(1)}</p>
  `;
}

const shareBtn = document.getElementById("shareBtn");
if (shareBtn) {
  shareBtn.addEventListener("click", function() {
    const text = "Check today's football predictions! Best Bet: " + bestBet.match.home + " vs " + bestBet.match.away + " - " + bestBet.prediction.best + " (" + bestBet.prediction.confidence + "%) - https://bit.ly/4Ad68ZL";
    window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
  });
}
