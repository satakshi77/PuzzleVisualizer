window.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();   
        handleClick();
    });

});

document.getElementById("home-pg").addEventListener("click", function() {
    window.location.href = "index.html";
});
//onclick event handler for the "Solve" button
function handleClick(){
    const n=Number(document.getElementById("input-num").value);   
    const solutions = solveNQueens(n);
    renderBoards(solutions, n);
}
//renderBoards function to display the solutions on the webpage
function renderBoards(results, n) {
    const container = document.getElementById("output");
    container.innerHTML = "";

    results.forEach(board => {
        const boardDiv = document.createElement("div");
        boardDiv.className = "board";
        boardDiv.style.setProperty("--n", n);

        board.forEach((row, r) => {
            for (let c = 0; c < n; c++) {
                const cell = document.createElement("div");
                cell.className = "cell";

                // checker pattern
                if ((r + c) % 2 === 0) {
                    cell.classList.add("light");
                } else {
                    cell.classList.add("dark");
                }

                cell.textContent = row[c] === "Q" ? "♛" : "";

                boardDiv.appendChild(cell);
            }
        });

        container.appendChild(boardDiv);
    });
}
//code for nQueens problem
function solveNQueens(n) {
    let res = [];
    let board = Array.from({ length: n }, () => Array(n).fill('.'));

    const backtrack = (r) => {
        if (r === n) {
            res.push(board.map((row) => row.join('')));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (isSafe(r, c, board)) {
                board[r][c] = 'Q';
                backtrack(r + 1);
                board[r][c] = '.';
            }
        }
    };
    backtrack(0);
    return res;
}

/**
 * @param {number} r
 * @param {number} c
 * @param {string[][]} board
 * @return {boolean}
 */
function isSafe(r, c, board) {
        for (let i = r - 1; i >= 0; i--) {
            if (board[i][c] === 'Q') return false;
        }
        for (let i = r - 1, j = c - 1; i >= 0 && j >= 0; i--, j--) {
            if (board[i][j] === 'Q') return false;
        }
        for (let i = r - 1, j = c + 1; i >= 0 && j < board.length; i--, j++) {
            if (board[i][j] === 'Q') return false;
        }
        return true;
    }
    