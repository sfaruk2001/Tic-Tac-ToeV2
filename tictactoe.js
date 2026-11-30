
//Turned factory into IIFE b/c need only 1 board object
let gameBoard = (function GameBoard() {
    let board = ['', '', '', '', '', '', '', '', ''];

    const getBoard = () => {
        return board;
    }

    //input based on the tiles being ordered 1-9. Subtract 1 to account for index
    const inputMark = (mark, position) => {
        if (board[position - 1] === '') {
            board[position - 1] = mark;
        } else {
            return;
        }
    }

    //isFilled method to be used by UI side
    const isFilled = (position) => {
        if (board[position - 1] === '') {
            return false;
        } else {
            return true;
        }
    }

    const printBoard = () => {
        let board2d = [
            [board[0], board[1], board[2]],
            [board[3], board[4], board[5]],
            [board[6], board[7], board[8]],
        ];

        console.log(board2d);
    }

    const clearBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = '';
        }
    }

    return { getBoard, inputMark, printBoard, isFilled, clearBoard };
})();

//player_num denotes if 1st or 2nd player
function Player(mark, name, player_num) {

    const getMark = () => {
        return mark;
    }

    const getName = () => {
        return name;
    }

    const setName = (newName) => {
        //In case we need to give default name
        if (newName === '') {
            if (player_num === 1) {
                newName = 'Player 1';
            } else {
                newName = 'Player 2';
            }
        } else {
            name = newName;
        }
    }

    return { getMark, getName, setName };
}

//controls the game flow and state
const game = (function gameController() {
    //gameBoard object is global
    let player1 = Player('X', 'Player 1', 1);
    let player2 = Player('O', 'Player 2', 2);
    let isGameOver = false;
    let isTied = false;
    let activePlayer = player1;

    let winCombos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6,], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]

    ];

    const getGameOverStatus = () => {
        return isGameOver;
    }

    const getTieStatus = () => {
        return isTied;
    }

    const getPlayer1 = () => {
        return player1;
    }

    const getPlayer2 = () => {
        return player2;
    }

    const getActivePlayer = () => {
        return activePlayer;
    }

    const switchActivePlayer = () => {
        activePlayer = (activePlayer === player1) ? player2 : player1;
    }

    const printNewTurn = () => {
        gameBoard.printBoard();
        console.log(`${(getActivePlayer()).getName()}'s Turn.`);
    }

    const checkForWin = (board, player) => {
        for (let i = 0; i < winCombos.length; i++) {
            if (board[(winCombos[i][0])] === player.getMark() && board[(winCombos[i][1])] === player.getMark() && board[(winCombos[i][2])] === player.getMark()) {
                isGameOver = true;
                return;
            }
        }
    }

    const checkForTie = (board) => {
        for (let i = 0; i < board.length; i++) {
            if (board[i] === '') {
                return;
            }
        }

        isTied = true;
        isGameOver = true;
    }

    const playTurn = (position) => {
        if (isGameOver === true) {
            console.log("The game is Over!");
            return;
        }

        if (gameBoard.isFilled(position)) {
            console.log('ERROR! Please enter another position as the one you entered is invalid.');
            return;
        } else {
            gameBoard.inputMark((getActivePlayer()).getMark(), position);

            //possibly check for a win
            checkForWin(gameBoard.getBoard(), getActivePlayer());
            if (isGameOver === true) {
                gameBoard.printBoard();
                console.log(`${getActivePlayer().getName()} has won the game`);
                return;
            }

            //possibly check for a tie?
            checkForTie(gameBoard.getBoard());
            if (isTied === true && isGameOver === true) {
                gameBoard.printBoard();
                console.log(`It's a tie!`);
                return;
            }


            switchActivePlayer();
            printNewTurn();
        }
    }

    const resetGame = () => {
        gameBoard.clearBoard();
        isGameOver = false;
        isTied = false;
        activePlayer = player1;
    }

    return { getActivePlayer, getPlayer1, getPlayer2, getTieStatus, getGameOverStatus, playTurn, resetGame, getBoard: gameBoard.getBoard };

})();

//Display object. When finished it should be an IIFE
function displayController() {
    let boardContainer = document.querySelector('.container');
    let cellArr = document.querySelectorAll('.cell');
    let status = document.querySelector('.gameStatus');
    let reset = document.querySelector('.reset');
    let submit = document.querySelector('.submitButton');
    let form = document.querySelector('form');
    let p1Input = document.querySelector('#p1-input');
    let p2Input = document.querySelector('#p2-input');

    const render = () => {
        for (let i = 0; i < cellArr.length; i++) {
            cellArr[i].textContent = game.getBoard()[i];
        }

        if (game.getTieStatus()) {
            status.textContent = "It's a tie";
        } else if (game.getGameOverStatus()) {
            status.textContent = `${game.getActivePlayer().getName()} won the game!`;
        } else {
            status.textContent = `${game.getActivePlayer().getName()}'s turn!`;
        }


    }

    const inputTurn = (e) => {
        let cellPosition = e.target.dataset.pos;
        game.playTurn(cellPosition);
        render();
    }

    const resetGame = () => {
        game.resetGame();
        render();
    }

    const inputPlayers = () => {
        form.setAttribute('style', "display: none;");
        game.getPlayer1().setName(p1Input.value);
        game.getPlayer2().setName(p2Input.value);
        status.textContent = `${game.getActivePlayer().getName()}'s turn`;
        boardContainer.setAttribute('style', 'display: grid;');
        status.setAttribute('style', 'display: block;');
        submit.setAttribute('style', 'display: block;');
        reset.setAttribute('style', 'display: block;');
        

    }

    boardContainer.addEventListener('click', inputTurn);
    reset.addEventListener('click', resetGame);
    submit.addEventListener('click', inputPlayers);
    

    return {render, inputTurn};

}


//Testing displayController if works. 
let display = displayController();











