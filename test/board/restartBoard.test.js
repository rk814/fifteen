import {afterEach, beforeEach, describe, expect, jest, test} from "@jest/globals"
import {restartBoard} from "../../src/modules/board/restartBoard.js";

jest.mock("../../src/modules/board/createBoard.js");


import {createBoard} from "../../src/modules/board/createBoard.js";


describe("boardRestart", () => {
    let container


    beforeEach(() => {
        document.body.innerHTML = "<div class='game-container js-hard-border-color'></div>" +
            "<div id='game-message-box'>Congrats!</div>" +
            "<button class='menu-level-button'></button>"
        container = document.querySelector(".game-container")
    })


    afterEach(() => {
        jest.restoreAllMocks()
    })

    describe("restart board", () => {
        test("board tiles should be reset on starting positions", () => {
            container.innerHTML = "<div>old content</div>"

            restartBoard()

            expect(container.innerHTML).not.toEqual("<div>old content</div>")
            expect(container.innerHTML).toEqual("")
            expect(createBoard).toHaveBeenCalled()
        })

        test("board should have removed coloring", () => {
            restartBoard()

            expect(container.classList.contains("js-hard-border-color")).toBeFalsy()
        })

        test("congrats should be removed", () => {
            restartBoard()

            const msgBox = document.getElementById('game-message-box')

            expect(msgBox.textContent).toEqual("")
        })
    })
})