let grid = [];
let agent = { x: 0, y: 0 };
let pits = [{ x: 1, y: 2 }];
let wumpus = { x: 2, y: 2 };
let visited = [];

function createWorld() {
  let r = rows.value;
  let c = cols.value;

  grid = [];
  visited = [];

  let table = document.getElementById("grid");
  table.innerHTML = "";

  for (let i = 0; i < r; i++) {
    let row = table.insertRow();
    grid[i] = [];
    for (let j = 0; j < c; j++) {
      let cell = row.insertCell();
      cell.className = "unknown";
      grid[i][j] = cell;
    }
  }

  agent = { x: 0, y: 0 };
  grid[0][0].className = "agent";
  perceive();
}

function perceive() {
  let breeze = pits.some(p =>
    Math.abs(p.x - agent.x) + Math.abs(p.y - agent.y) === 1
  );

  let stench =
    Math.abs(wumpus.x - agent.x) + Math.abs(wumpus.y - agent.y) === 1;

  document.getElementById("percept").innerText =
    `Breeze: ${breeze} | Stench: ${stench}`;

  infer(breeze);
}

function infer(breeze) {
  let dirs = [[1,0],[-1,0],[0,1],[0,-1]];

  dirs.forEach(d => {
    let nx = agent.x + d[0];
    let ny = agent.y + d[1];

    if (grid[nx] && grid[nx][ny] && grid[nx][ny].className === "unknown") {
      grid[nx][ny].className = breeze ? "danger" : "safe";
    }
  });
}

function nextMove() {
  let dirs = [[1,0],[0,1],[-1,0],[0,-1]];

  for (let d of dirs) {
    let nx = agent.x + d[0];
    let ny = agent.y + d[1];

    if (grid[nx] && grid[nx][ny] &&
        grid[nx][ny].className === "safe" &&
        !visited.some(v => v.x === nx && v.y === ny)) {

      grid[agent.x][agent.y].className = "safe";
      agent = { x: nx, y: ny };
      grid[nx][ny].className = "agent";
      visited.push(agent);
      perceive();
      return;
    }
  }

  alert("No safe move found (logic based)");
}