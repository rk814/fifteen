import {restartBoard} from "../board/restartBoard.js";
import {currentLevel} from "../game/startGame.js";


export function addResetButtonEvent() {
    const reset = document.getElementById('reset')
    reset.addEventListener('click', () => {
        restartBoard()
    })
}

export function addLevelButtonsEvents() {
    const levels = document.querySelector('.menu-level')
    levels.addEventListener('click', (event) => {
        const button = event.target
        const level = button.id
        if (!button.classList.contains("current-level") && button.classList.contains("menu-level-button")) {
            currentLevel.set(level)
            restartBoard();
        }
    })
}

// todo congrats is not disappearing