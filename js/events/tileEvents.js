import {readTileSizeFromCSS} from "../utils/cssReader.js";
import {Position} from "../utils/position.js";


let container

export function addTilesEvents() {
    container = document.querySelector('.game-container')

    container.addEventListener('click', (event) => {

        const emptyTile = document.getElementById('empty')
        const emptyPos = getTilePosition(emptyTile)
        const nTile = event.target
        const targetPos = getTilePosition(nTile)

        if (isMoveValid(emptyPos, targetPos)) {
            swapTilesPositions(nTile, emptyTile);
            showCongratsIfVictory();
        }
    })
}

function getTilePosition(target) {
    return new Position(parseInt(target.style.left), parseInt(target.style.top));
}

function isMoveValid(emptyPos, targetPos) {
    const tileSize = readTileSizeFromCSS()

    return (targetPos.x - emptyPos.x === 0 && Math.abs(targetPos.y - emptyPos.y) === tileSize) ||
        (Math.abs(targetPos.x - emptyPos.x) === tileSize && targetPos.y - emptyPos.y === 0);
}

function swapTilesPositions(nTile, emptyTile) {
    [nTile.style.left, emptyTile.style.left] = [emptyTile.style.left, nTile.style.left];
    [nTile.style.top, emptyTile.style.top] = [emptyTile.style.top, nTile.style.top]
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
        const previousTile = tiles[i - 1]
        const currentTile = tiles[i]
        if ((currentTile.style.top < previousTile.style.top) ||
            (currentTile.style.top === previousTile.style.top && currentTile.style.left < previousTile.style.left)) {
            return false;
        }
    }
    console.log('You won!')
    return true;
}