import {Board} from "../../src/modules/board/Board.js"
import {test, describe, expect, jest} from "@jest/globals"
import * as assert from "node:assert"

const printerMock = jest.mock("../../src/modules/board/PositionPrinter.js")


describe("Board", () => {

    const getInversions = (positions) => {
        let inversions = 0
        for (let i = 0; i < positions.length; i++) {
            for (let j = i + 1; i < positions.length; j++) {
                if (positions[i] > positions[j]) {
                    inversions++
                }
            }
        }
        return inversions
    }


    test("constructor should generate unique and random positions", () => {
        const board = new Board(3, 3)

        expect(board.positions.length).toEqual(9)
        expect(board.positions).not.toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
        expect(board.positions.sort).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
    })

    test("constructor should generate solvable puzzles for the simplest case", () => {
        const board = new Board(2, 2)

        expect(board.positions).any(
            [1, 2, 3, 0],
            [1, 2, 0, 2],
            [2, 1, 0, 3],
            [2, 3, 1, 0],
            [3, 1, 2, 0],
            [3, 2, 0, 1],
        )

        assert(board.positions).not.any(
            [1, 2, 0, 3],
            [1, 3, 2, 0],
            [2, 1, 3, 0],
            [2, 3, 0, 1],
            [3, 1, 0, 2],
            [3, 2, 1, 0]
        )
    })

    test("constructor should generate solvable puzzles for odd width", () => {
        const board = new Board(5, 5)

        const inversions = getInversions(board.positions)

        expect(inversions % 2 === 0).toBeTruthy()
    })

    test("constructor should generate solvable puzzles for even width", () => {
        const board = new Board(4, 4)

        const inversions = getInversions(board.positions)

        const emptyRow = 4 - Math.floor(board.positions.indexOf(0) / 4)

        expect((inversions + emptyRow) % 2 === 0).toBeTruthy()
    })

    test.each([
        [0, "0px", "40px"],
        [2, "40px", "0px"],
        [5, "40px", "80px"],
        [7, "40px", "40px"],
        [8, "80px", "80px"],
    ])("getHTMLPosition", (tile, expectedX, expectedY) => {
        const board = new Board(3, 3)
        board.position = [3, 6, 1, 0, 8, 7, 2, 4, 5]

        const actual = board.getHTMLPosition(tile)

        assert(actual).toEqual([expectedX, expectedY])
    })

    test.each([
        [["0px", "40px"], 0],
        [["40px", "0px"], 2],
        [["40px", "80px"], 5],
        [["40px", "40px"], 7],
        [["80px", "80px"], 8]
    ])("getTileByHTMLPosition", (position, expected) => {
        const board = new Board(3, 3)
        board.position = [3, 6, 1, 0, 8, 7, 2, 4, 5]

        const actual = board.getTileByHTMLPosition(position)

        expect(actual).toEqual(expected)
    })

    test("updateTileWidth", () => {
        const board = new Board(3, 3)
        board.updateTileWidth()

        expect(printerMock).toHaveBeenCalledTimes(2)
    })
})
