const guiBoard = document.querySelector(".board");

const cellBtns = guiBoard.querySelectorAll(".cell");
const restartGame = document.querySelector(".restart");

cellBtns.forEach(element => {
    element.addEventListener("click", () => {
        element.textContent = "x"
        console.log(element.dataset.index)
    })
});

// Restart Button Working

restartGame.addEventListener("click", () => {
    window.location.reload();
})


function Gameboard() {
	const board = ["", "", "", "", "", "", "", "", ""];

	const getBoard = () => board;

	const placeMark = (index, marker) => {
		if (board[index] === "") {
			board[index] = marker;
		} else {
			console.log("There is already someone");
		}
	};
	const reset = () => {
		board.fill("");
	};
	return { getBoard, placeMark, reset };
}

function Player() {
    const name = "";
    const marker = "";
    return {name, marker};
}

function GameController() {
    const checkTurn = () => {

    };

    const checkMark = () => {

    };
    const switchPlayer = () => {

    };
}