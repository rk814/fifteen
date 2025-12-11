import {jest} from "@jest/globals"
import {restartBoard} from "../js/board/restartBoard.js";

jest.mock("../js/board/boardSetup.js");


import {createBoard} from "../js/board/boardSetup.js";


describe("boardRestart", () => {
    let container


    beforeEach(() => {
        document.body.innerHTML = "<div class='game-container js-hard-border-color'>" +
            "<button class='menu-level-button'></button>" +
            "</div>"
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
    })
})