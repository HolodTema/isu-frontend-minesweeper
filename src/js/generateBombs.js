import { CellType, GAME_FIELD_HEIGHT, GAME_FIELD_WIDTH } from "./const";

export function generateBombs(busyRowIndex, busyColumnIndex) {
    const cellCoords = [];
    for (let i = 0; i < GAME_FIELD_HEIGHT; ++i) {
        for (let j = 0; j < GAME_FIELD_WIDTH; ++j) {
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

    for (let rowIndex = 0; rowIndex < GAME_FIELD_HEIGHT; ++rowIndex) {
        for (let columnIndex = 0; columnIndex < GAME_FIELD_WIDTH; ++columnIndex) {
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
