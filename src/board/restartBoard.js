import {createBoard} from "./boardSetup.js";

let container

export function restartBoard() {
    container = document.querySelector('.game-container')
    removeTiles()
    removeButtonColors()
    createBoard()
}

function removeTiles() {
    container.innerHTML = ''
}

function removeButtonColors() {
    const classList = container.classList
    for (const className of classList) {
        if (className.startsWith("src") && className.endsWith("border-color")) {
            classList.remove(className)
        }
    }

}