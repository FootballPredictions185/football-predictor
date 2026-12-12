const matches = [
  {
    home: "Arsenal",
    away: "Chelsea",
    homeLast5Goals: 9,
    awayLast5Goals: 6,
    homeLast5Conceded: 4,
    awayLast5Conceded: 7
  },
  {
    home: "Man City",
    away: "Liverpool",
    homeLast5Goals: 11,
    awayLast5Goals: 10,
    homeLast5Conceded: 5,
    awayLast5Conceded: 6
  }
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
matches.forEach(m => {
  const p = predict(m);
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
  container.appendChild(div);
});
