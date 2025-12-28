import {createBoard} from "./createBoard.js";

let container

export function restartBoard() {
    container = document.querySelector('.game-container')
    removeTiles()
    removeButtonColors()

    removeCongrats()
    createBoard()
}

function removeTiles() {
    container.innerHTML = ''
}

function removeButtonColors() {
    const classList = container.classList
    for (const className of classList) {
        if (className.startsWith("js") && className.endsWith("border-color")) {
            classList.remove(className)
        }
    }
}

function removeCongrats() {
    const msgBox = document.getElementById("game-message-box")
    msgBox.textContent = ""
}
