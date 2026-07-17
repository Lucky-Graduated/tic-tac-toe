// Query Selector for the setup

// Query Selector for the game
const guiBoard = document.querySelector(".board");
const cellBtns = guiBoard.querySelectorAll(".cell");
const restartGame = document.querySelector(".restart");

// All possible comb to win the game
const winning_combinations = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];

let isClicked = true;

// Draw the X or O
cellBtns.forEach((cell) => {
	cell.addEventListener("click", () => {
		const index = Number(cell.dataset.index);
		game.playRound(index);
	});
});

// Restart Button Working
restartGame.addEventListener("click", () => {
	window.location.reload();
});

// GameBoard
function Gameboard() {
	const board = ["", "", "", "", "", "", "", "", ""];

	const getBoard = () => board;
	const placeMark = (index, playerMark) => {
		if (board[index] === "") {
			board[index] = playerMark;
			return true;
		}
		return false;
	};
	const reset = () => {
		board.fill("");
	};
	return { getBoard, placeMark, reset };
}

function Player(name, marker) {
	return {
		name,
		marker,
	};
}

function GameController() {
	// Game board
	const gameboard = Gameboard();

	// Players
	const player1 = Player("What", "X");
	const player2 = Player("Why", "O");

	// Game state
	let currentPlayer = player1;
	let gameOver = false;

	const switchPlayers = () => {
		if (currentPlayer === player1) {
			currentPlayer = player2;
		} else {
			currentPlayer = player1;
		}
	};

	const playRound = (index) => {
		// Try to place the current player's mark
		const validMove = gameboard.placeMark(index, currentPlayer.marker);

		if (validMove) {
			gameOver = checkWinner();
			if(!gameOver) {
				switchPlayers();
			}
			if(gameOver) {
				console.log("winner is this guy", currentPlayer.name);
				return;
			}
		}
		// If the move is invalid, stop here
		if (!validMove) {
			console.log("Cell already occupied!");
			return;
		}

		// For now, just print the board
		console.log(gameboard.getBoard());
	};

	const checkWinner = () => {
		const board = gameboard.getBoard();
		for (let i = 0; i < winning_combinations.length; i++) {
			const [a, b, c] = winning_combinations[i];
			if (
				board[a] === currentPlayer.marker &&
				board[b] === currentPlayer.marker &&
				board[c] === currentPlayer.marker
			) {
				console.log("Winner is ", currentPlayer.name);
				return true;
			}
		}
	};

	return {
		playRound,
	};
}

const game = GameController();
