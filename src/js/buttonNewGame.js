export function showButtonNewGame() {
    const buttonNewGame = document.querySelector('.game-header__button-new-game');
    buttonNewGame.classList.add('game-header__button-new-game--visible');
}

export function hideButtonNewGame() {
    const buttonNewGame = document.querySelector('.game-header__button-new-game');
    buttonNewGame.classList.remove('game-header__button-new-game--visible');
}
