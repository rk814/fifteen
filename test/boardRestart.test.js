import {jest} from "@jest/globals"
import {restartBoard} from "../src/moduls/board/restartBoard.js";

jest.mock("../src/moduls/board/createBoard.js");


import {createBoard} from "../src/moduls/board/createBoard.js";


describe("boardRestart", () => {
    let container


    beforeEach(() => {
        document.body.innerHTML = "<div class='game-container src-hard-border-color'>" +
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

            expect(container.classList.contains("src-hard-border-color")).toBeFalsy()
        })
    })
})