const API_URL = "https://script.google.com/macros/s/AKfycbxVlXl7nU9FNZiNoTGoyekK3X5llZ_Og794rsMBx-Y37Lxkd1dAAH0GJQgcJJ1ubTg/exec";

// ADD TEAM
async function addTeam() {
  const teamName = document.getElementById("teamName").value;
  const players = document.getElementById("players").value.split(",");

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "addTeam",
      teamName,
      players
    })
  });

  alert("Team added");
}

// GENERATE FIXTURES
async function generateFixtures() {
  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({ action: "generateFixtures" })
  });

  loadFixtures();
}

// LOAD FIXTURES
async function loadFixtures() {
  const res = await fetch(API_URL);
  const data = await res.json();

  const table = document.querySelector("#fixtures tbody");
  table.innerHTML = "";

  data.forEach(row => {
    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${row[0]}</td>
      <td>${row[1]}</td>
      <td>${row[2]}</td>
      <td><input id="score-${row[0]}"></td>
      <td>
        <select id="winner-${row[0]}">
          <option>${row[1]}</option>
          <option>${row[2]}</option>
        </select>
      </td>
      <td><button onclick="saveResult(${row[0]})">Save</button></td>
    `;

    table.appendChild(tr);
  });
}

// SAVE RESULT
async function saveResult(id) {
  const score = document.getElementById(`score-${id}`).value;
  const winner = document.getElementById(`winner-${id}`).value;

  await fetch(API_URL, {
    method: "POST",
    body: JSON.stringify({
      action: "saveResult",
      matchId: id,
      score,
      winner
    })
  });

  loadPoints();
}

// LOAD POINTS
async function loadPoints() {
  const res = await fetch(API_URL + "?type=points");
  const data = await res.json();

  const table = document.querySelector("#points tbody");
  table.innerHTML = "";

  Object.entries(data).forEach(([team, pts]) => {
    let tr = document.createElement("tr");
    tr.innerHTML = `<td>${team}</td><td>${pts}</td>`;
    table.appendChild(tr);
  });
}

// INIT
loadFixtures();
loadPoints();