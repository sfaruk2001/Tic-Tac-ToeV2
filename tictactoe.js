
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

    return { getBoard, inputMark, printBoard, isFilled };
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

    return {getMark, getName, setName};
}

//controls the game flow and state
function gameController() {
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
            if (board[(winCombos[i][0])] ===  player.getMark() && board[(winCombos[i][1])] === player.getMark() && board[winCombos([i][3])] === player.getMark()) {
                isGameOver = true;
                return;
            }
        } 
    }

    const checkForTie = () => {

    }

    const playTurn = (position) => {
        if (isGameOver === true) {
            return;
        }

        if (gameBoard.isFilled(position)) {
            console.log('ERROR! Please enter another position as the one you entered is filled.');
            return;
        } else {
            gameBoard.inputMark((getActivePlayer()).getMark(), position);
            //possibly check for a win
            checkForWin(gameBoard, getActivePlayer());
            if (gameOver === true) {
                gameBoard.printBoard;
                console.log(`${getActivePlayer().getName} has won the game`);
                return;
            }
            
            //possibly check for a tie?
        }
    }

    return {getActivePlayer};

}





