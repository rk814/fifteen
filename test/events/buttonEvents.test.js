import {describe, jest, test, beforeEach, afterEach, expect} from "@jest/globals"
import {addGameEvents} from "../../src/modules/events/gameEvents.js";

jest.mock("../../src/modules/game/startGame.js", () => ({
    currentLevel: {
        set: jest.fn()
    }
}))
jest.mock("../../src/modules/utils/cssReader.js", () => ({readTileSizeFromCSS: jest.fn(() => 80)}))
jest.mock("../../src/modules/board/restartBoard.js", () => ({restartBoard: jest.fn()}))

import {restartBoard} from "../../src/modules/board/restartBoard.js"

import {currentLevel} from "../../src/modules/game/startGame.js"

describe("button events", () => {

    beforeEach(() => {
        document.body.innerHTML = "<body>" +
            "<div class='game-container'></div>" +
            "<div class='menu-level'>" +
            "<button class='menu-level-button current-level' id='easy'>E</button>" +
            "<button class='menu-level-button' id='hard'>E</button>" +
            "<button class='menu-reset-button' id='reset'>Reset</button>" +
            "<div id=\"game-message-box\"></div>" +
            "</div></body>"


        addGameEvents()
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    test("should start new game on chosen level", () => {
        const button = document.querySelector("#hard")
        const clickEvent = new Event("click", {bubbles: true})
        currentLevel.id = "easy"

        button.dispatchEvent(clickEvent)

        expect(restartBoard).toHaveBeenCalled()
        expect(currentLevel.set).toHaveBeenCalledWith("hard")
    })

    test("should do nothing if clicked on current level", () => {
        const button = document.querySelector("#easy")
        const clickEvent = new Event("click", {bubbles: true})
        currentLevel.id = "easy"

        button.dispatchEvent(clickEvent)

        expect(restartBoard).toHaveBeenCalledTimes(0)
        expect(currentLevel.set).not.toHaveBeenCalled()
    })

    test("should restart game on th same level", () => {
        const button = document.querySelector("#reset")
        const clickEvent = new Event("click", {bubbles: false})

        button.dispatchEvent(clickEvent)

        expect(restartBoard).toHaveBeenCalled()
    })
})