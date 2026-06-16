document.getElementById("home-pg").addEventListener("click",()=>{
    window.location.href="index.html";
});
const board = document.getElementById("board");
let maze = [];

function generateGrid() {

    const n = Number(document.getElementById("size").value);

    if (n < 2) {
        alert("Enter a valid size");
        return;
    }

    maze = Array.from({ length: n }, () => Array(n).fill(1));

    board.innerHTML = "";

    board.style.gridTemplateColumns = `repeat(${n}, 35px)`;

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {

            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.row = r;
            cell.dataset.col = c;

            if (r === 0 && c === 0) {
                cell.classList.add("start");
            }

            if (r === n - 1 && c === n - 1) {
                cell.classList.add("end");
            }

            cell.addEventListener("click", () => {

                // don't block start/end
                if (
                    (r === 0 && c === 0) ||
                    (r === n - 1 && c === n - 1)
                ) {
                    return;
                }

                if (maze[r][c] === 1) {
                    maze[r][c] = 0;
                    cell.classList.add("blocked");
                } else {
                    maze[r][c] = 1;
                    cell.classList.remove("blocked");
                }
            });

            board.appendChild(cell);
        }
    }
}

// backtracking
function solveMaze() {

    const n = maze.length;

    if (n === 0) return;

    // Remove old path colors
    document.querySelectorAll(".cell").forEach(cell => {
        cell.classList.remove("path");
    });

    let visited = Array.from(
        { length: n },
        () => Array(n).fill(false)
    );

    let path = [];

    function dfs(r, c) {

        // out of bounds
        if (
            r < 0 ||
            c < 0 ||
            r >= n ||
            c >= n
        ) {
            return false;
        }

        // blocked or already visited
        if (
            maze[r][c] === 0 ||
            visited[r][c]
        ) {
            return false;
        }

        visited[r][c] = true;
        path.push([r, c]);

        // reached destination
        if (
            r === n - 1 &&
            c === n - 1
        ) {
            return true;
        }

        // move:
        // right, down, left, up
        if (
            dfs(r, c + 1) ||
            dfs(r + 1, c) ||
            dfs(r, c - 1) ||
            dfs(r - 1, c)
        ) {
            return true;
        }

        // backtrack
        path.pop();

        return false;
    }

    let found = dfs(0,0);

    if (!found) {
        alert("No path exists!");
        return;
    }

    // Draw path
    path.forEach(([r,c])=>{

        // don't overwrite start/end colors
        if(
            (r===0 && c===0) ||
            (r===n-1 && c===n-1)
        ){
            return;
        }

        const cell=document.querySelector(
            `[data-row="${r}"][data-col="${c}"]`
        );

        cell.classList.add("path");

    });

}