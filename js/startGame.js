import {CurrentLevel} from "./utils/currentLevel.js"
import {createBoard} from "./boardSetup.js"
import {addGameEvents} from "./gameEvents.js"

export {startGame, currentLevel}


const currentLevel = new CurrentLevel()


function startGame(defaultLevel) {
    currentLevel.set(defaultLevel)

    addEventListener('load', () => {
        createBoard()
        addGameEvents()
    })
}
