import {currentLevel} from "../game/startGame.js";
import {readTileSizeFromCSS} from "../utils/cssReader.js";
import {Board} from "./Board.js";


let container

export function createBoard() { // todo rename to createGame
    container = document.querySelector('.game-container')
    const tileSize = readTileSizeFromCSS()

    setBoardSize(tileSize)
    setBoardColor()
    boldActiveLevelButton()
    createTiles(tileSize)
}

function setBoardSize(tileSize) {
    container.setAttribute('style',
        `width: ${currentLevel.boardSize.x * tileSize}px;
        height: ${currentLevel.boardSize.y * tileSize}px;`)
}

function setBoardColor() {
    const level = currentLevel.id
    container.classList.add(`js-${level}-border-color`)
}

function boldActiveLevelButton() {
    const buttons = document.querySelectorAll(".menu-level-button")
    buttons.forEach(button => {
        if (button.id === currentLevel.id) {
            button.classList.add("current-level")
        } else {
            button.classList.remove("current-level")
        }
    })
}

function createTiles(tileSize) {
    const board = new Board(currentLevel.boardSize.x, currentLevel.boardSize.y)

    for (let i = 1; i < board.board.length; i++) {
        const position = board.getPosition(i).multiply(tileSize)
        createTile(position, i, i)
    }
    createEmptyTile(board.getPosition(0).multiply(tileSize))
}

function createTile(position, id, text) {
    let tile = document.createElement('div')
    tile.id = String(id)
    tile.textContent = String(text)
    tile.className = 'game-tile'
    tile.style.left = `${position.x}px`
    tile.style.top = `${position.y}px`
    container.appendChild(tile)
}

function createEmptyTile(position) {
    createTile(position, "empty", "")
}
