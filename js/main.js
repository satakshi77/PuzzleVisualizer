function switchmode(){
    var e=document.body;
    e.classList.toggle("dark-mode");
}
document.getElementById("nqueen-card").addEventListener("click", function() {
    window.location.href = "nqueen.html";
});
document.getElementById("sudoku-card").addEventListener("click", function() {
    window.location.href = "sudoku.html";
});
document.getElementById("ratmaze-card").addEventListener("click", function() {
    window.location.href = "ratmaze.html";
});