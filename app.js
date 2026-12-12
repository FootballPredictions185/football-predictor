const matches = [
  { home: "Arsenal", away: "Chelsea", homeLast5Goals: 9, awayLast5Goals: 6, homeLast5Conceded: 4, awayLast5Conceded: 7, league: "Premier League" },
  { home: "Man City", away: "Liverpool", homeLast5Goals: 11, awayLast5Goals: 10, homeLast5Conceded: 5, awayLast5Conceded: 6, league: "Premier League" },
  { home: "Real Madrid", away: "Barcelona", homeLast5Goals: 12, awayLast5Goals: 11, homeLast5Conceded: 4, awayLast5Conceded: 5, league: "La Liga" },
  { home: "Man United", away: "Tottenham", homeLast5Goals: 7, awayLast5Goals: 8, homeLast5Conceded: 8, awayLast5Conceded: 7, league: "Premier League" },
  { home: "Inter Milan", away: "AC Milan", homeLast5Goals: 10, awayLast5Goals: 8, homeLast5Conceded: 3, awayLast5Conceded: 6, league: "Serie A" },
  { home: "Bayern Munich", away: "Dortmund", homeLast5Goals: 14, awayLast5Goals: 9, homeLast5Conceded: 5, awayLast5Conceded: 8, league: "Bundesliga" },
  { home: "PSG", away: "Marseille", homeLast5Goals: 12, awayLast5Goals: 7, homeLast5Conceded: 4, awayLast5Conceded: 7, league: "Ligue 1" },
  { home: "Gor Mahia", away: "AFC Leopards", homeLast5Goals: 6, awayLast5Goals: 5, homeLast5Conceded: 3, awayLast5Conceded: 4, league: "FKF Premier League" }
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
  return { homeExpected, awayExpected, homeWin, draw, awayWin };
}

const container = document.getElementById("matches");
let bestBet = null;
let bestConfidence = 0;

matches.forEach(m => {
  const p = predict(m);
  const confidence = Math.max(p.homeWin, p.draw, p.awayWin);
  if (confidence > bestConfidence) {
    bestConfidence = confidence;
    let tip = p.homeWin === confidence ? `Home Win - ${m.home}` : p.awayWin === confidence ? `Away Win - ${m.away}` : "Draw";
    bestBet = { match: `${m.home} vs ${m.away}`, tip, confidence, league: m.league };
  }
  const div = document.createElement("div");
  div.className = "match-card";
  div.innerHTML = `
    <span class="league">${m.league}</span>
    <h3>${m.home} vs ${m.away}</h3>
    <div class="score">Expected: ${p.homeExpected.toFixed(1)} - ${p.awayExpected.toFixed(1)}</div>
    <div class="probabilities">
      <div class="prob-box"><span>Home Win</span><strong>${p.homeWin}%</strong></div>
      <div class="prob-box"><span>Draw</span><strong>${p.draw}%</strong></div>
      <div class="prob-box"><span>Away Win</span><strong>${p.awayWin}%</strong></div>
    </div>
  `;
  container.appendChild(div);
});

if (bestBet) {
  document.getElementById("best-bet").innerHTML = `
    <h2>⭐ Best Bet of the Day</h2>
    <p><strong>${bestBet.match}</strong> - ${bestBet.league}</p>
    <p class="best-tip">${bestBet.tip} (${bestBet.confidence}% Confidence)</p>
    <p class="disclaimer">18+ | Gamble Responsibly | For information only</p>
  `;
}

function shareWhatsApp() {
  const text = `Check today's football predictions! Best Bet: ${bestBet.match} - ${bestBet.tip} (${bestBet.confidence}%) - https://footballpredictions185.github.io/football-predictor/`;
  window.open("https://wa.me/?text=" + encodeURIComponent(text), "_blank");
}
