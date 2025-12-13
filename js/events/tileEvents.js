import {readTileSizeFromCSS} from "../utils/cssReader.js";
import {Position} from "../utils/position.js";


let container

export function addTilesEvents() {
    container = document.querySelector('.game-container')

    container.addEventListener('click', (event) => {

        const emptyTile = document.getElementById('empty')
        const emptyPos = getTilePosition(emptyTile)
        const targetTile = event.target
        const targetPos = getTilePosition(targetTile)

        if (isMoveValid(emptyPos, targetPos)) {
            swapTilesPositions(targetTile, emptyTile);
            showCongratsIfVictory();
        }
    })
}

function getTilePosition(target) {
    return new Position(parseInt(target.style.left), parseInt(target.style.top));
}

function isMoveValid(emptyPos, targetPos) {
    const tileSize = readTileSizeFromCSS()
    const moveVector = targetPos.subtract(emptyPos)

    return moveVector.length === tileSize
}

function swapTilesPositions(targetTile, emptyTile) {
    [targetTile.style.left, emptyTile.style.left] = [emptyTile.style.left, targetTile.style.left];
    [targetTile.style.top, emptyTile.style.top] = [emptyTile.style.top, targetTile.style.top]
}

function showCongratsIfVictory() {
    if (isVictory()) setTimeout(() => {
        const messageBox = document.getElementById('game-message-box');
        messageBox.textContent = 'Congratulations, You won!'
    }, 100);
}

function isVictory() {
    const tiles = container.children

    for (let i = 1; i < tiles.length; i++) {
        const previousPos = getTilePosition(tiles[i - 1])
        const currentPos = getTilePosition(tiles[i])
        if (currentPos.compareTo(previousPos) !== 1) {
            return false
        }
    }
    console.log('You won!')
    return true;
}