import { CellState, CellType, GameState } from './const.js';
import {GameEvent, sendGameEvent} from "./gameEvent";

export function onCellClicked(event, rowIndex, columnIndex) {
    if (event.button === 0) {
        // левая кнопка мыши, открываем ячейку
        handleCellOpen(rowIndex, columnIndex);
    }
    if (event.button === 2) {
        // правая кнопка мыши, ставим флаг
        handleCellFlag(rowIndex, columnIndex);
    }
}

export function handleCellOpen(rowIndex, columnIndex) {
    if (game.state === GameState.IDLE) {
        sendGameEvent(GameEvent.START, { rowIndex, columnIndex });
    }
    else if (game.state === GameState.IN_PROGRESS) {
        sendGameEvent(GameEvent.STEP, { rowIndex, columnIndex, action: 'open' });
    }
}

export function handleCellFlag(rowIndex, columnIndex) {
    if (game.state !== GameState.IN_PROGRESS) {
        return;
    }
    sendGameEvent(GameEvent.STEP, { rowIndex, columnIndex, action: 'flag' });
}

export function makeTurnOpenField(rowIndex, columnIndex) {
    if (rowIndex < 0 || rowIndex > 11 || columnIndex < 0 || columnIndex > 11) {
        return;
    }
    const cell = game.field[rowIndex][columnIndex];
    if (cell.state === CellState.OPENED || cell.state === CellState.FLAG) {
        return;
    }
    if (cell.type === CellType.BOMB) {
        sendGameEvent(GameEvent.END, { result: 'game-over' })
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
            sendGameEvent(GameEvent.END, { result: 'victory' })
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

export function makeTurnSetFlag(rowIndex, columnIndex) {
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
