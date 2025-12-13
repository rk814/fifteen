import {readTileSizeFromCSS} from "../utils/cssReader.js";


let container

export function addTilesEvents() {
    container = document.querySelector('.game-container')

    container.addEventListener('click', (event) => {

        const emptyTile = document.getElementById('empty')
        const [emptyX, emptyY] = getTilePosition(emptyTile) // todo create pos object ???
        const nTile = event.target
        const [targetX, targetY] = getTilePosition(nTile)

        if (isMoveValid(emptyX, emptyY, targetX, targetY)) {
            swapTilesPositions(nTile, emptyTile);
            showCongratsIfVictory();
        }
    })
}

function getTilePosition(target) {
    return [parseInt(target.style.left), parseInt(target.style.top)];
}

function isMoveValid(emptyX, emptyY, targetX, targetY) {
    const tileSize = readTileSizeFromCSS()

    return (targetX - emptyX === 0 && Math.abs(targetY - emptyY) === tileSize) ||
        (Math.abs(targetX - emptyX) === tileSize && targetY - emptyY === 0);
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