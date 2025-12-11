import {currentLevel} from "./startGame.js"
import {readTileSizeFromCSS} from "./utils/cssReader.js";
import {restartBoard} from "./board/restartBoard.js";

// split into two files

let container

export function addGameEvents() {
    container = document.querySelector('.game-container')
    addTilesEvents()
    addLevelButtonsEvents()
    addResetButtonEvent()
}


function addTilesEvents() {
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

// todo refactor
function isVictory() {
    const tiles = container.children;
    let previousTile = null
    for (const tile of tiles) {
        if (previousTile === null) {
            previousTile = tile
            continue
        }
        if ((tile.style.top < previousTile.style.top) || (tile.style.top === previousTile.style.top && tile.style.left < previousTile.style.left)) {
            return false;
        }
        previousTile = tile

    }
    console.log('You won!')
    return true;
}

function addResetButtonEvent() {
    const reset = document.getElementById('reset')
    reset.addEventListener('click', () => {
        restartBoard()
    })
}

function addLevelButtonsEvents() {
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