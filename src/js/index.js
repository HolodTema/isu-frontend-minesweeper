(function() {

    function onCellClicked(event, rowIndex, columnIndex) {
        if (event.button === 0) {
            // левая кнопка мыши, открываем ячейку
            handleCellOpen(rowIndex, columnIndex);
        }
        if (event.button === 2) {
            // правая кнопка мыши, ставим флаг
            handleCellFlag(rowIndex, columnIndex);
        }
    }

    function handleCellOpen(rowIndex, columnIndex) {
        if (game.state === GameState.IDLE) {
            generateBombs(rowIndex, columnIndex);
            setGameStateInProgress();
            makeTurnOpenField(rowIndex, columnIndex);
        }
        else if (game.state === GameState.IN_PROGRESS) {
            makeTurnOpenField(rowIndex, columnIndex)
        }
    }

    function handleCellFlag(rowIndex, columnIndex) {
        if (game.state !== GameState.IN_PROGRESS) {
            return;
        }
        makeTurnSetFlag(rowIndex, columnIndex);
    }

    function setCellKeyboardFocus(rowIndex, columnIndex) {
        rowIndex = Math.max(0, Math.min(11, rowIndex));
        columnIndex = Math.max(0, Math.min(11, columnIndex));

        const oldCell = game.field[game.keyboardRowIndex][game.keyboardColumnIndex];
        if (oldCell) {
            oldCell.element.classList.remove('game-field__cell--focused');
        }

        game.keyboardRowIndex = rowIndex;
        game.keyboardColumnIndex = columnIndex;

        game.field[rowIndex][columnIndex].element.classList.add('game-field__cell--focused');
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
        while (setBombCoords.size < game.amountBombs) {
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
                    if (neighborRowIndex < 0 || neighborRowIndex > 11 || neighborColumnIndex < 0 || neighborColumnIndex > 11) {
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

    function makeTurnOpenField(rowIndex, columnIndex) {
        console.log('makeTurnOpenField', rowIndex, columnIndex);
        if (rowIndex < 0 || rowIndex > 11 || columnIndex < 0 || columnIndex > 11) {
            return;
        }
        const cell = game.field[rowIndex][columnIndex];
        if (cell.state === CellState.OPENED || cell.state === CellState.FLAG) {
            return;
        }
        if (cell.type === CellType.BOMB) {
            setGameStateGameOver();
            return;
        }
        else {
            if (cell.type !== CellType.EMPTY) {
                // тут мы знаем, что наша ячейка не пустая и не бомба.
                // то есть тут 100% наша ячейка - число от 1 до 8. И надо это число показать текстом
                cell.element.textContent = cell.type;
            }
            cell.state = CellState.OPENED;
            cell.element.dataset.state = CellState.OPENED;
            game.amountOpenedCells++;

            // проверка условия на победу
            // что число открытых ячеек = числу всех ячеек минус число всех бомб
            if (game.amountOpenedCells === 144 - game.amountBombs) {
                setGameStateVictory();
                return;
            }

            if (cell.type === CellType.EMPTY) {
                const neighborRowIndices = [rowIndex-1, rowIndex, rowIndex+1];
                const neighborColumnIndices = [columnIndex-1, columnIndex, columnIndex+1];
                for (let neighborRowIndex of neighborRowIndices) {
                    for (let neighborColumnIndex of neighborColumnIndices) {
                        if (neighborRowIndex === rowIndex && neighborColumnIndex === columnIndex) {
                            continue;
                        }
                        makeTurnOpenField(neighborRowIndex, neighborColumnIndex);
                    }
                }
            }
        }
    }

    function makeTurnSetFlag(rowIndex, columnIndex) {
        const cell = game.field[rowIndex][columnIndex];
        if (cell.state === CellState.OPENED) {
            return;
        }
        else if (cell.state === CellState.CLOSED) {
            cell.state = CellState.FLAG
            cell.element.dataset.state = CellState.FLAG;
        }
        else if (cell.state === CellState.FLAG) {
            cell.state = CellState.CLOSED
            cell.element.dataset.state = CellState.CLOSED;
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
                // у нас стрелочная функция внутри addEventListener() в коде ниже - это замыкание
                // чтобы замыкание захватывало переменные rowIndex и columnIndex не по ссылке,
                // а по значению, делаем так. Чтобы мы передавали в параметры колбэка текущие индексы строки и столбца,
                // а не просто ссылки на переменные после цикла, которые равны 12
                const r = rowIndex;
                const c = columnIndex;
                cell.addEventListener('mouseup', (event) => {
                    onCellClicked(event, r, c);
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
        game.state = GameState.IN_PROGRESS;
        showTimer();
        startTimer();
        showButtonNewGame();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Try not to die of bombs!';
    }

    function setGameStateVictory() {
        game.state = GameState.VICTORY;
        stopTimer();
        showButtonNewGame();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Victory!';

        for (let rowIndex = 0; rowIndex < 12; rowIndex++) {
            for (let columnIndex = 0; columnIndex < 12; columnIndex++) {
                const cell = game.field[rowIndex][columnIndex];
                cell.state = CellState.OPENED;
                cell.element.dataset.state = CellState.OPENED;
            }
        }
    }

    function setGameStateGameOver() {
        game.state = GameState.GAME_OVER;
        stopTimer();
        showButtonNewGame();
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Game Over!';

        for (let rowIndex = 0; rowIndex < 12; rowIndex++) {
            for (let columnIndex = 0; columnIndex < 12; columnIndex++) {
                const cell = game.field[rowIndex][columnIndex];
                cell.state = CellState.OPENED;
                cell.element.dataset.state = CellState.OPENED;
            }
        }
    }

    function setGameStateIdle() {
        game.state = GameState.IDLE;
        game.amountOpenedCells = 0;
        stopTimer();
        hideTimer();
        hideButtonNewGame();
        setCellKeyboardFocus(0, 0);
        const textGameStatus = document.querySelector('.game-header__game-status');
        textGameStatus.textContent = 'Click to any cell to start the game!';

        for (let rowIndex = 0; rowIndex < 12; rowIndex++) {
            for (let columnIndex = 0; columnIndex < 12; columnIndex++) {
                const cell = game.field[rowIndex][columnIndex];
                cell.type = CellType.EMPTY;
                cell.element.dataset.type = CellType.EMPTY;
                cell.state = CellState.CLOSED;
                cell.element.dataset.state = CellState.CLOSED;
                cell.element.textContent = '';
                cell.amountNearBombs = 0;
            }
        }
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
            return;
        }
        clearInterval(callbackId);
        window.game.timerCallbackId = null;
    }

    function showTimer() {
        const textTimer = document.querySelector('.game-header__timer');
        textTimer.classList.add('game-header__timer--visible');
    }

    function hideTimer() {
        const textTimer = document.querySelector('.game-header__timer');
        textTimer.classList.remove('game-header__timer--visible');
    }

    function showButtonNewGame() {
        const buttonNewGame = document.querySelector('.game-header__button-new-game');
        buttonNewGame.classList.add('game-header__button-new-game--visible');
    }

    function hideButtonNewGame() {
        const buttonNewGame = document.querySelector('.game-header__button-new-game');
        buttonNewGame.classList.remove('game-header__button-new-game--visible');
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
    //
    // объект состояния игры
    window.game = {
        state: GameState.IDLE,
        field: buildFieldArrayFromDOM(),
        amountBombs: 15,
        amountOpenedCells: 0,
        timerSeconds: 0,
        timerCallbackId: null,
        keyboardRowIndex: 0,
        keyboardColumnIndex: 0
    };

    const buttonNewGame = document.querySelector('.game-header__button-new-game');
    buttonNewGame.addEventListener('click', () => {
        setGameStateIdle();
    })

    // у нас правой кнопкой мыши происходит постановка флага на ячейку, поэтому
    // контекстные меню не нужны
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
        // по нажатию клавиш ставим preventDefault()
        // потому что по умолчанию нажатия на стрелки или пробел может вызвать
        // скроллинг на странице. А нам скроллить нечего, у нас клавиши для управления
        // игрой

        if (game.state === GameState.GAME_OVER || game.state === GameState.VICTORY) {
            return;
        }

        switch (e.key) {
            case 'ArrowUp':
                e.preventDefault();
                setCellKeyboardFocus(game.keyboardRowIndex - 1, game.keyboardColumnIndex);
                break;
            case 'ArrowDown':
                e.preventDefault();
                setCellKeyboardFocus(game.keyboardRowIndex + 1, game.keyboardColumnIndex);
                break;
            case 'ArrowLeft':
                e.preventDefault();
                setCellKeyboardFocus(game.keyboardRowIndex, game.keyboardColumnIndex - 1);
                break;
            case 'ArrowRight':
                e.preventDefault();
                setCellKeyboardFocus(game.keyboardRowIndex, game.keyboardColumnIndex + 1);
                break;
            case ' ':
            case 'Enter':
                e.preventDefault();
                if (e.ctrlKey || e.metaKey) {
                    handleCellFlag(game.keyboardRowIndex, game.keyboardColumnIndex);
                } else {
                    handleCellOpen(game.keyboardRowIndex, game.keyboardColumnIndex);
                }
                break;
        }
    });
    setCellKeyboardFocus(0, 0);
})();

