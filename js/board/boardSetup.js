import {currentLevel} from "../game/startGame.js";
import {readTileSizeFromCSS} from "../utils/cssReader.js";
import {popRandom} from "../utils/arrayUtils.js";


let container

// todo changing size and pos during resize ????

export function createBoard() {
    container = document.querySelector('.game-container')
    const tileSize = readTileSizeFromCSS()
    const positions = createTilesPositions(tileSize)
    const emptyTilePosition = positions.pop()

    setBoardSize(tileSize)
    setBoardColor()
    boldActiveLevelButton()
    createTiles(positions)
    createEmptyTile(emptyTilePosition)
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

function createTilesPositions(tileSize) {
    const array = [];
    for (let y = 0; y < currentLevel.boardSize.y; y++) {
        for (let x = 0; x < currentLevel.boardSize.x; x++) {
            array.push([x * tileSize, y * tileSize])
        }
    }
    return array
}

function createTiles(positions) {
    const numTiles = positions.length
    let i = 0
    while (i < numTiles) {
        const position = popRandom(positions)
        createTile(position, String(i + 1), String(i + 1))
        i++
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
    tile.style.left = `${position[0]}px`
    tile.style.top = `${position[1]}px`
    container.appendChild(tile)
}
