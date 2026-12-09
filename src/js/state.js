import { GameState } from './const';
import { buildFieldArrayFromDOM } from './gameField.js';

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