import {CurrentLevel} from "../utils/currentLevel.js"
import {createBoard} from "../board/createBoard.js"
import {addGameEvents} from "../events/gameEvents.js"


export let currentLevel


export function startGame(config) {
    currentLevel = new CurrentLevel(config.LEVELS)
    currentLevel.set(config.DEFAULT_LEVEL)

    addEventListener('load', () => {
        createBoard()
        addGameEvents()
    })
}
