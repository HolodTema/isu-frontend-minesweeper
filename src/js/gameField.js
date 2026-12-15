import { CellType, CellState, GAME_FIELD_WIDTH, GAME_FIELD_HEIGHT } from './const.js';
import { onCellClicked } from './turnHandlers.js';

function generateFieldElements() {
    const gameField = document.querySelector('.game-field');
    for (let i = 0; i < GAME_FIELD_HEIGHT; ++i) {
        const gameFieldRow = document.createElement('DIV');
        gameFieldRow.classList.add('game-field__row');
        for (let j = 0; j < GAME_FIELD_WIDTH; ++j) {
            const gameFieldCell = document.createElement('DIV');
            gameFieldCell.classList.add('game-field__cell');
            gameFieldCell.dataset.state = 'closed';
            gameFieldCell.dataset.type = 'empty';
            gameFieldRow.appendChild(gameFieldCell);
        }
        gameField.appendChild(gameFieldRow);
    }
}

export function buildFieldArrayFromDOM() {
    generateFieldElements()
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

export function setCellKeyboardFocus(rowIndex, columnIndex) {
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
