console.log('mäng algas');

const playername = 'otsija';

console.log(playername);

let playerx = 2;
let playery = 0;

console.log(playername + "on asukohal x=" + playerx + ", y=" + playery);

const map = [
    "############",
    "#.....#....#",
    "#...#...#..#",
    "#...#..#...#",
    "#..#...##..#",
    "#....#.#T..#",
    "#..#...#...#",
    "#..#...#...#",
    "############",7
];
console.log("esimese aare" + map[5][8]);
for (let y = 0; y < map.length; y++) {
    let row = map[y];

    for (let x = 0; x < row.length; x++) {
        let tile = row[x];
        console.log("x=" + x + ", y=" + y + " on " + tile);
    }}      
const board = document.getElementById("board");
board.style.gridTemplateColumns = "repeat(" + map[0].length + ", 48px)";
const cell = document.createElement("div");
for (let y = 0; y < map.length; y++) {
    const row = map[y];
    for (let x = 0; x < row.length; x++) {
        const tile = row[x];
        const cell = document.createElement("div");
cell.className = "cell";
    }}
    if (tile === "#")
    cell.classList.add("wall");

if (tile === "T") {
    cell.textContent = "🪙";

if (x === playerx && y === playery) {
    cell.textContent = "👤";

}
board.appendChild(cell);
}