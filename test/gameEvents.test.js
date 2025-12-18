import {addGameEvents} from "../src/moduls/events/gameEvents.js";

jest.mock("../src/moduls/game/startGame.js", () => ({
    currentLevel: {
        set: jest.fn()
    }
}))
jest.mock("../src/moduls/utils/cssReader.js", () => ({readTileSizeFromCSS: jest.fn(() => 80)}))
jest.mock("../src/moduls/board/restartBoard.js", () => ({restartBoard: jest.fn()}))

import {restartBoard} from "../src/moduls/board/restartBoard.js"

import {currentLevel} from "../src/moduls/game/startGame.js"

describe("game events", () => {
    let container

    beforeEach(() => {
        document.body.innerHTML = "<body>" +
            "<div class='game-container'>" +
            "<div id='4' class='game-tile' style='left:400px; top:260px'></div>" +
            "<div id='5' class='game-tile' style='left:400px; top:320px'></div>" +
            "<div id='6' class='game-tile' style='left:320px; top:400px'></div>" +
            "<div id='empty' class='game-tile' style='left:400px; top:400px'></div>" +
            "</div>" +
            "<div class='menu-level'>" +
            "<button class='menu-level-button current-level' id='easy'>E</button>" +
            "<button class='menu-level-button' id='hard'>E</button>" +
            "<button class='menu-reset-button' id='reset'>Reset</button>" +
            "<div id=\"game-message-box\"></div>" +
            "</div></body>"
        container = document.querySelector(".game-container")

        addGameEvents()
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    test("should move the tile when move is valid", () => {
        const tile = document.getElementById("6")
        const empty = document.querySelector("#empty")
        const clickEvent = new Event('click', {bubbles: true})

        tile.dispatchEvent(clickEvent)

        expect(tile.style.left).toEqual("400px")
        expect(tile.style.top).toEqual("400px")
        expect(empty.style.left).toEqual("320px")
        expect(empty.style.top).toEqual("400px")
    })

    test("should show congrats when winner", () => {
        jest.useFakeTimers()
        const consoleSpy = jest.spyOn(console, "log").mockImplementation(()=>{})
        const tile = document.getElementById("6")
        const empty = document.getElementById("empty")
        tile.style.left = "400px"
        tile.style.top = "400px"
        empty.style.left = "320px"
        empty.style.top = "400px"
        const messageBox = document.getElementById("game-message-box")
        const clickEvent = new Event('click', {bubbles: true})

        tile.dispatchEvent(clickEvent)

        expect(tile.style.left).toEqual("320px")
        expect(tile.style.top).toEqual("400px")
        jest.runAllTimers()
        expect(messageBox.innerHTML).toEqual("Congratulations, You won!")
        expect(consoleSpy).toHaveBeenCalledWith("You won!")
        consoleSpy.mockRestore()
    })

    test("should not show congrats", () => {
        jest.useFakeTimers()
        const tile = document.getElementById("6")
        const messageBox = document.getElementById("game-message-box")
        const clickEvent = new Event('click', {bubbles: true})

        tile.dispatchEvent(clickEvent)

        jest.runAllTimers()
        expect(messageBox.innerHTML).toEqual("")
    })

    test("should not show congrats when no winner", () => {
        const tile = document.getElementById("5")
        const messageBox = document.getElementById("game-message-box")
        const clickEvent = new Event('click', {bubbles: true})

        tile.dispatchEvent(clickEvent)

        expect(tile.style.top).toEqual("400px")
        expect(tile.style.left).toEqual("400px")
        expect(messageBox.innerHTML).toEqual("")
    })

    test("should not move the tile when move is invalid", () => {
        const tile = document.getElementById("4")
        const empty = document.querySelector("#empty")
        const clickEvent = new Event('click', {bubbles: true})

        tile.dispatchEvent(clickEvent)

        expect(tile.style.left).toEqual("400px")
        expect(tile.style.top).toEqual("260px")
        expect(empty.style.left).toEqual("400px")
        expect(empty.style.top).toEqual("400px")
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