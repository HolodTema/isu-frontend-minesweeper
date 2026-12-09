(function() {

    function onCellClicked(event, rowIndex, columnIndex) {
        if (window.game.state === GameState.IDLE) {
            generateBombs(rowIndex, columnIndex);
            setGameStateInProgress();
        }
    }

    function generateBombs(busyRowIndex, busyColumnIndex) {
        const cellCoords = [];
        for (let i = 0; i < 12; ++i) {
            for (let j = 0; j < 12; ++j) {
                if (i === busyRowIndex && j === busyColumnIndex) {
                    continue;
                }
                cellCoords.push([i, j]);
            }
        }

        const setBombCoords = new Set()
        while (setBombCoords.size < 30) {
            const randomIndex = Math.floor(Math.random() * 143)
            setBombCoords.add(cellCoords[randomIndex]);
        }

        for (const bombCoord of setBombCoords) {
            const bombRowIndex = bombCoord[0];
            const bombColumnIndex = bombCoord[1];

            const neighborRowIndices = [bombRowIndex-1, bombRowIndex, bombRowIndex+1];
            const neighborColumnIndices = [bombColumnIndex-1, bombColumnIndex, bombColumnIndex+1];
            for (let neighborRowIndex of neighborRowIndices) {
                for (let neighborColumnIndex of neighborColumnIndices) {
                    if (neighborRowIndex < 0 || neighborRowIndex > 11 || neighborColumnIndex < 0 || neighborColumnIndex >= 11) {
                        continue;
                    }
                    if (neighborRowIndex === bombRowIndex && neighborColumnIndex === bombColumnIndex) {
                        game.field[neighborRowIndex][neighborColumnIndex].type = CellType.BOMB;
                        game.field[neighborRowIndex][neighborColumnIndex].element.dataset.type = CellType.BOMB;
                    }
                    else {
                        game.field[neighborRowIndex][neighborColumnIndex].amountNearBombs++;
                    }
                }
            }
        }

        for (let rowIndex = 0; rowIndex < 12; ++rowIndex) {
            for (let columnIndex = 0; columnIndex < 12; ++columnIndex) {
                const cell = game.field[rowIndex][columnIndex];
                if (cell.type !== CellType.BOMB) {
                    if (cell.amountNearBombs === 1) {
                        cell.type = CellType.N1;
                        cell.element.dataset.type = CellType.N1;
                    }
                    if (cell.amountNearBombs === 2) {
                        cell.type = CellType.N2;
                        cell.element.dataset.type = CellType.N2;
                    }
                    if (cell.amountNearBombs === 3) {
                        cell.type = CellType.N3;
                        cell.element.dataset.type = CellType.N3;
                    }
                    if (cell.amountNearBombs === 4) {
                        cell.type = CellType.N4;
                        cell.element.dataset.type = CellType.N4;
                    }
                    if (cell.amountNearBombs === 5) {
                        cell.type = CellType.N5;
                        cell.element.dataset.type = CellType.N5;
                    }
                    if (cell.amountNearBombs === 6) {
                        cell.type = CellType.N6;
                        cell.element.dataset.type = CellType.N6;
                    }
                    if (cell.amountNearBombs === 7) {
                        cell.type = CellType.N7;
                        cell.element.dataset.type = CellType.N7;
                    }
                    if (cell.amountNearBombs === 8) {
                        cell.type = CellType.N8;
                        cell.element.dataset.type = CellType.N8;
                    }
                }
            }
        }
    }

    function buildFieldArrayFromDOM() {
        const field = [];
        const listRows = document.querySelectorAll('.game-field__row');

        let rowIndex = 0;
        for (let row of listRows) {
            const listCells = row.querySelectorAll('.game-field__cell');

            const rowCells = [];

            let columnIndex = 0;
            for (let cell of listCells) {
                cell.addEventListener('click', (event) => {
                    onCellClicked(event, rowIndex, columnIndex);
                });
                rowCells.push({
                    rowIndex: rowIndex,
                    columnIndex: columnIndex,
                    type: CellType.EMPTY,
                    state: CellState.CLOSED,
                    amountNearBombs: 0,
                    element: cell
                });
                ++columnIndex;
            }
            field.push(rowCells)
            ++rowIndex;
        }
        return field;
    }

    function setGameStateInProgress() {
        window.game.state = GameState.IN_PROGRESS;
        showTimer();
        startTimer();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Try not to die of bombs!';
    }

    function setGameStateVictory() {
        stopTimer();

        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Victory!';
    }

    function setGameStateGameOver() {
        stopTimer();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Game Over!';
    }

    function setGameStateIdle() {
        hideTimer();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Click to any cell to start the game!';
    }

    function startTimer() {
        const textTimer = document.querySelector('.game-header__timer');
        textTimer.textContent = '00:00';
        window.game.timerSeconds = 0;

        window.game.timerCallbackId = setInterval(() => {
            window.game.timerSeconds++;
            const strMinutes = String(Math.floor(window.game.timerSeconds / 60)).padStart(2, '0');
            const strSeconds = String(window.game.timerSeconds % 60).padStart(2, '0');
            textTimer.textContent = `${strMinutes}:${strSeconds}`;
        }, 1000);
    }

    function stopTimer() {
        const callbackId = window.game.timerCallbackId
        if (callbackId === null) {
            console.error('Error: unable to stop timer. Callback function id is null');
            return;
        }
        clearInterval(callbackId);
    }

    function showTimer() {
        const textTimer = document.querySelector('.game-header__timer');
        textTimer.classList.add('game-header__timer--visible');
    }

    function hideTimer() {
        const textTimer = document.querySelector('.game-header__timer');
        textTimer.classList.remove('game-header__timer--visible');
    }

    // Вообще, я программирую Android Kotlin приложения, и там для состояний экрана
    // часто используют enum или sealed-class. Я гуглил, как сделать enum
    // в JavaScript - через Object.freeze()
    // IDLE - игра ждет, пока пользователь нажмет кнопку new game
    // IN_PROGRESS - игра идет, таймер идет
    // VICTORY - то же, что и IDLE, но есть надпись "Victory"
    // GAME_OVER - то же, что и IDLE, но есть надпись "Game Over"
    const GameState = Object.freeze({
        IDLE: 'idle',
        IN_PROGRESS: 'in-progress',
        VICTORY: 'victory',
        GAME_OVER: 'game-over',
    });

    const CellType = Object.freeze({
        EMPTY: 'empty',
        BOMB: 'bomb',
        N1: '1',
        N2: '2',
        N3: '3',
        N4: '4',
        N5: '5',
        N6: '6',
        N7: '7',
        N8: '8',
    });

    const CellState = Object.freeze({
        CLOSED: 'closed',
        FLAG: 'flag',
        OPENED: 'opened'
    })

    // сейчас я храню состояние игры как поля объекта window. Возможно, позже,
    // переделаю на хранение в local storage

    // объект состояния игры
    window.game = {
        state: GameState.IDLE,
        field: buildFieldArrayFromDOM(),
        amountBombs: 30,
        amountFlags: 0,
        amountOpenedCells: 0,
        timerSeconds: 0,
        timerCallbackId: null
    };

    const buttonNewGame = document.querySelector('.game-header__button-new-game');
    buttonNewGame.addEventListener('click', () => {
        setGameStateInProgress();
    })
})();

