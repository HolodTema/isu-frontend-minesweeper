import {handleCellOpen, makeTurnOpenField} from "./turnHandlers";
import {generateBombs} from "./generateBombs";
import {setGameStateInProgress} from "./gameStateHandlers";

export const GameEvent = Object.freeze({
    START: 'mine.start',
    STEP:  'mine.step',
    END:   'mine.end',
    RESET: 'mine.reset',
});

export function sendGameEvent(type, detail = {}) {
    document.dispatchEvent(new CustomEvent(type, { detail }));
}

export function registerGameEventListeners() {
    document.addEventListener(GameEvent.START, (event) => {
        const { rowIndex, columnIndex } = event.detail;
        generateBombs(rowIndex, columnIndex);
        setGameStateInProgress();
        makeTurnOpenField(rowIndex, columnIndex);
    });

    document.addEventListener(GameEvent.STEP, (event) => {
        const { rowIndex, columnIndex, action } = event.detail;
        if (action === 'open') {
            makeTurnOpenField(rowIndex, columnIndex);
        } else if (action === 'flag') {
            makeTurnSetFlag(rowIndex, columnIndex);
        }
    });
}