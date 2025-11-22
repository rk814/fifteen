import {currentLevel} from "./startGame.js";
import {readTileSizeFromCSS} from "./utils/cssReader.js";

const container = document.querySelector('.game-container')


// todo changing size and pos during resize ????


export function createBoard() {
    const tileSize = readTileSizeFromCSS()
    const positions = createTilesPositions(tileSize)
    const emptyTilePosition = positions.pop()

    setBoardSize(tileSize)
    setBoardColor()
    boldActiveLevelButton()
    createTiles(positions)
    createEmptyTile(emptyTilePosition)
}

export function restartBoard() {
    resetBoard()
    createBoard()
}

function resetBoard() {
    container.innerHTML = ''
}

function setBoardSize(tileSize) {
    container.setAttribute('style',
        `width: ${currentLevel.boardSize * tileSize}px;
        height: ${currentLevel.boardSize * tileSize}px;`)
}

function setBoardColor() {
    container.style.borderColor = currentLevel.color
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

export function createTilesPositions(tileSize) {
    const array = [];
    for (let y = 0; y < currentLevel.boardSize; y++) {
        for (let x = 0; x < currentLevel.boardSize; x++) {
            array.push([x * tileSize, y * tileSize])
        }
    }
    return array
}

export function popRandomElement(array) {
    const index = Math.random() * array.length | 0
    const [randomElement] = array.splice(index, 1)
    return randomElement
}


function createTiles(positions) {
    let i = positions.length + 1
    while (positions.length > 0) {
        const position = popRandomElement(positions)
        createTile(position, String(i + 1), String(i + 1))
        i--
    }
}

function createEmptyTile(position) {
    createTile(position, "empty")
}

function createTile(position, id, text = "") {
    let tile = document.createElement('div')
    tile.id = id
    tile.textContent = text
    tile.className = 'game-tile'
    tile.style.left = position[0] + 'px'
    tile.style.top = position[1] + 'px'
    tile.style.borderColor = currentLevel.color
    container.appendChild(tile)
}
