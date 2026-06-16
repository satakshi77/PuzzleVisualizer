document.getElementById("home-pg").addEventListener("click", () => {
    window.location.href = "index.html";
});
const board = document.getElementById("board");
let selectedCell = null;

// 9x9 sudoku state
let sudoku = Array.from({ length: 9 }, () => Array(9).fill(0));

// Create grid
document.addEventListener("DOMContentLoaded", () => {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {

            const cell = document.createElement("div");
            cell.classList.add("cell");

            cell.dataset.row = r;
            cell.dataset.col = c;

            cell.addEventListener("click", () => {

                document.querySelectorAll(".cell")
                    .forEach(c => c.classList.remove("selected"));

                cell.classList.add("selected");
                selectedCell = cell;
            });

            board.appendChild(cell);
        }
    }
});

// Insert number
function insertNum(num) {
    if (!selectedCell) return;

    const row = Number(selectedCell.dataset.row);
    const col = Number(selectedCell.dataset.col);

    if (num === "" || num === 0) {
        selectedCell.textContent = "";
        sudoku[row][col] = 0;
    } else {
        selectedCell.textContent = num;
        sudoku[row][col] = Number(num);
    }
}

// Solve button trigger
function solve() {
    const boardCopy = sudoku.map(row => [...row]);

    if (!isBoardValid(boardCopy)) {
        alert("Invalid board (duplicate values)");
        return;
    }
    
    const solved = solveSudoku(boardCopy);

    if (!solved) {
        alert("No solution exists");
        return;
    }

    sudoku = boardCopy;
    renderBoard();
}

// Render updated board
function renderBoard() {
    document.querySelectorAll(".cell").forEach(cell => {
        const r = cell.dataset.row;
        const c = cell.dataset.col;
        cell.textContent = sudoku[r][c] !== 0 ? sudoku[r][c] : "";
    });
}

// Backtracking solver
function solveSudoku(board) {
    const empty = findEmpty(board);
    if (!empty) return true;

    const [row, col] = empty;

    for (let num = 1; num <= 9; num++) {
        if (isValid(board, row, col, num)) {
            board[row][col] = num;

            if (solveSudoku(board)) return true;

            board[row][col] = 0;
        }
    }

    return false;
}

// Find empty cell
function findEmpty(board) {
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (board[r][c] === 0) return [r, c];
        }
    }
    return null;
}

// Validate move
function isValid(board, row, col, num) {

    for (let c = 0; c < 9; c++)
        if (board[row][c] === num) return false;

    for (let r = 0; r < 9; r++)
        if (board[r][col] === num) return false;

    const sr = Math.floor(row / 3) * 3;
    const sc = Math.floor(col / 3) * 3;

    for (let r = sr; r < sr + 3; r++) {
        for (let c = sc; c < sc + 3; c++) {
            if (board[r][c] === num) return false;
        }
    }

    return true;
}

function isBoardValid(board) {

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {

            const num = board[r][c];
            if (num === 0) continue;

            board[r][c] = 0;

            if (!isValid(board, r, c, num)) {
                board[r][c] = num;
                return false;
            }

            board[r][c] = num;
        }
    }

    return true;
}

function reset() {
    sudoku = Array.from({ length: 9 }, () => Array(9).fill(0));
    renderBoard();
}