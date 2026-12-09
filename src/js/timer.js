export function startTimer() {
    const textTimer = document.querySelector('.game-header__timer');
    textTimer.textContent = '00:00';
    window.game.timerSeconds = 0;

    window.game.timerCallbackId = setInterval(() => {
        window.game.timerSeconds++;
        const strMinutes = String(Math.floor(window.game.timerSeconds / 60)).padStart(2, '0');
        const strSeconds = String(window.game.timerSeconds % 60).padStart(2, '0');
        textTimer.textContent = `${strMinutes}:${strSeconds}`;
    }, 1000);
}

export function stopTimer() {
    const callbackId = window.game.timerCallbackId
    if (callbackId === null) {
        return;
    }
    clearInterval(callbackId);
    window.game.timerCallbackId = null;
}

export function showTimer() {
    const textTimer = document.querySelector('.game-header__timer');
    textTimer.classList.add('game-header__timer--visible');
}

export function hideTimer() {
    const textTimer = document.querySelector('.game-header__timer');
    textTimer.classList.remove('game-header__timer--visible');
}
