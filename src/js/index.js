import './state.js';
import { GameState } from './const.js';
import { handleCellFlag, handleCellOpen } from './turnHandlers.js';
import { setCellKeyboardFocus } from './gameField.js';
import { GameEvent, registerGameEventListeners, sendGameEvent } from "./gameEvent";

(function() {
    registerGameEventListeners();

    const buttonNewGame = document.querySelector('.game-header__button-new-game');
    buttonNewGame.addEventListener('click', () => {
        sendGameEvent(GameEvent.RESET);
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
