import {describe, jest, test, beforeEach, afterEach, expect} from "@jest/globals"
import {addGameEvents} from "../../src/modules/events/gameEvents.js";

jest.mock("../../src/modules/game/startGame.js", () => ({
    currentLevel: {
        set: jest.fn()
    }
}))
jest.mock("../../src/modules/utils/cssReader.js", () => ({readTileSizeFromCSS: jest.fn(() => 80)}))
jest.mock("../../src/modules/board/restartBoard.js", () => ({restartBoard: jest.fn()}))


describe("tile events", () => {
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
})