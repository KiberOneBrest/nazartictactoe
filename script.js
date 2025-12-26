let currentturn = "X";
let fragments = document.querySelectorAll(".fragment");
let result = document.querySelector(".result")
let btnStart = document.querySelector(".start")

btnStart.addEventListener("click", ()=>{
    resetBoard()
})

function changeTurn(ct, result) {
    if (ct === "X"){
        result.textContent = "Ходит 0"
        return "0";
        
    }
    else{
        result.textContent = "Ходит Х"
        return "X";
    } 
}

function checkWinner() {
    // Сохраняем содержимое всех клеток в массив
    let board = Array.from(fragments).map((f, i) => {
        return f.textContent;
    });

    // Все возможные комбинации победы (индексы ячеек)
    const winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // горизонтали
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // вертикали
        [0, 4, 8], [2, 4, 6]             // диагонали
    ];

    for (let combo of winningCombinations) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            result.textContent = `Победили ${board[a]}!`
            return true;
        }
    }

    // Проверка на ничью
    if (board.every(cell => cell !== "")) {
        result.textContent = "Ничья"
        return true;
    }

    return false;
}

// Функция для сброса доски
function resetBoard() {
    fragments.forEach((f, i) => {
        f.textContent = "";
    });
    currentturn = "X";
}

// Вызываем checkWinner после каждого хода
fragments.forEach((element, index) => {
    element.addEventListener("click", () => {
        if (element.textContent === "") {
            element.textContent = currentturn;
            if (!checkWinner()) {
                currentturn = changeTurn(currentturn, result);
            }
        } else {
            return;
        }
    });
});
