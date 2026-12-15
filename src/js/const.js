export const GAME_FIELD_WIDTH = 12;
export const GAME_FIELD_HEIGHT = 12;

// Вообще, я программирую Android Kotlin приложения, и там для состояний экрана
// часто используют enum или sealed-class. Я гуглил, как сделать enum
// в JavaScript - через Object.freeze()
// IDLE - игра ждет, пока пользователь нажмет кнопку new game
// IN_PROGRESS - игра идет, таймер идет
// VICTORY - то же, что и IDLE, но есть надпись "Victory"
// GAME_OVER - то же, что и IDLE, но есть надпись "Game Over"
export const GameState = Object.freeze({
    IDLE: 'idle',
    IN_PROGRESS: 'in-progress',
    VICTORY: 'victory',
    GAME_OVER: 'game-over',
});

export const CellType = Object.freeze({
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

export const CellState = Object.freeze({
    CLOSED: 'closed',
    FLAG: 'flag',
    OPENED: 'opened'
})
