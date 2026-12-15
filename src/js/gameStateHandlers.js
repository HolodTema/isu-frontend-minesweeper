import {CellState, GameState, CellType, GAME_FIELD_HEIGHT, GAME_FIELD_WIDTH} from './const.js';
import { hideTimer, showTimer, startTimer, stopTimer } from './timer.js';
import { hideButtonNewGame, showButtonNewGame } from './buttonNewGame.js';
import { setCellKeyboardFocus } from './gameField.js';

export function setGameStateInProgress() {
    game.state = GameState.IN_PROGRESS;
    showTimer();
    startTimer();
    showButtonNewGame();
    const textGameStatus = document.querySelector('.game-header__game-status');
    textGameStatus.textContent = 'Try not to die of bombs!';
}

export function setGameStateVictory() {
    game.state = GameState.VICTORY;
    stopTimer();
    showButtonNewGame();
    const textGameStatus = document.querySelector('.game-header__game-status');
    textGameStatus.textContent = 'Victory!';

    for (let rowIndex = 0; rowIndex < GAME_FIELD_HEIGHT; rowIndex++) {
        for (let columnIndex = 0; columnIndex < GAME_FIELD_WIDTH; columnIndex++) {
            const cell = game.field[rowIndex][columnIndex];
            cell.state = CellState.OPENED;
            cell.element.dataset.state = CellState.OPENED;
        }
    }
}

export function setGameStateGameOver() {
    game.state = GameState.GAME_OVER;
    stopTimer();
    showButtonNewGame();
    const textGameStatus = document.querySelector('.game-header__game-status');
    textGameStatus.textContent = 'Game Over!';

    for (let rowIndex = 0; rowIndex < GAME_FIELD_HEIGHT; rowIndex++) {
        for (let columnIndex = 0; columnIndex < GAME_FIELD_WIDTH; columnIndex++) {
            const cell = game.field[rowIndex][columnIndex];
            cell.state = CellState.OPENED;
            cell.element.dataset.state = CellState.OPENED;
        }
    }
}

export function setGameStateIdle() {
    game.state = GameState.IDLE;
    game.amountOpenedCells = 0;
    stopTimer();
    hideTimer();
    hideButtonNewGame();
    setCellKeyboardFocus(0, 0);
    const textGameStatus = document.querySelector('.game-header__game-status');
    textGameStatus.textContent = 'Click to any cell to start the game!';

    for (let rowIndex = 0; rowIndex < GAME_FIELD_HEIGHT; rowIndex++) {
        for (let columnIndex = 0; columnIndex < GAME_FIELD_WIDTH; columnIndex++) {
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
