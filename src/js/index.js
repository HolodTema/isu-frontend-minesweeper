(function() {

    function buildFieldArrayFromDOM() {
        const field = [];
        const listRows = document.querySelectorAll('.game-field__row');

        let rowIndex = 0;
        for (let row of listRows) {
            const listCells = row.querySelectorAll('.game-field__cell');

            const rowCells = [];

            let columnIndex = 0;
            for (let cell of listCells) {
                rowCells.push({
                    rowIndex: rowIndex,
                    columnIndex: columnIndex,
                    type: CellType.CLOSED,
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
        CLOSED: 'closed',
        FLAG: 'flag',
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

    // сейчас я храню состояние игры как поля объекта window. Возможно, позже,
    // переделаю на хранение в local storage

    // объект состояния игры
    window.game = {
        state: GameState.IDLE,
        field: buildFieldArrayFromDOM(),
        amountBombs: 30,
        amountFlags: 0,
        amountOpenedCells: 0
    };
})();

