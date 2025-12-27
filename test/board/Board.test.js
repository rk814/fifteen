import {Board} from "../../src/modules/board/Board.js"
import {test, describe, expect, jest, beforeEach, afterEach} from "@jest/globals"


describe("Board", () => {

    const mockPrinter = {
        updateTileWidth: jest.fn(),
        toHTMLPosition: jest.fn((x, y) => {
            return "test"
        }),
        fromHTMLPosition: jest.fn((x, y) => {
            return "test"
        }),
    }

    const getInversions = (positions) => {
        let inversions = 0
        for (let i = 0; i < positions.length; i++) {
            for (let j = i + 1; j < positions.length; j++) {
                const pos1 = positions[i]
                const pos2 = positions[j]
                if (pos1 !== 0 && pos2 !== 0 && pos1 > pos2) {
                    inversions++
                }
            }
        }
        return inversions
    }

    afterEach(() => {
        jest.clearAllMocks()
    })


    test("constructor should generate unique and random positions", () => {
        const board = new Board(3, 3, mockPrinter)

        expect(board.positions.length).toEqual(9)
        expect(board.positions).not.toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
        expect(board.positions).not.toEqual([1, 2, 3, 4, 5, 6, 7, 8, 0])
        expect(board.positions.sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for the simplest case", () => {
        const board = new Board(2, 2, mockPrinter)
        expect([
            [0, 1, 3, 2],
            [0, 2, 1, 3],
            [0, 3, 2, 1],
            [1, 0, 3, 2],
            // [1, 2, 0, 3], solved
            // [1, 2, 3, 0], solved
            [2, 0, 1, 3],
            [2, 3, 0, 1],
            [2, 3, 1, 0],
            [3, 0, 2, 1],
            [3, 1, 2, 0],
            [3, 1, 0, 2],

        ]).toContainEqual(board.positions)

        expect([
                [0, 1, 2, 3],
                [0, 2, 3, 1],
                [0, 3, 1, 2],
                [1, 0, 2, 3],
                [1, 3, 0, 2],
                [1, 3, 2, 0],
                [2, 0, 3, 1],
                [2, 1, 0, 3],
                [2, 1, 3, 0],
                [3, 0, 1, 2],
                [3, 2, 1, 0],
                [3, 2, 0, 1],
            ]
        ).not.toContainEqual(board.positions)
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for odd width", () => {
        const board = new Board(5, 5, mockPrinter)

        const inversions = getInversions(board.positions)

        expect(inversions % 2 === 0).toBe(true)
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for even width", () => {
        const board = new Board(4, 4, mockPrinter)

        const inversions = getInversions(board.positions)

        const emptyRow = 4 - Math.floor(board.positions.indexOf(0) / 4)

        expect((inversions + emptyRow) % 2 !== 0).toBe(true)
    })

    test.each([
        [0, 0, 1],
        [2, 0, 2],
        [5, 2, 2],
        [7, 2, 1],
        [8, 1, 1],
    ])("getHTMLPosition", (tile, expectedX, expectedY) => {
        const board = new Board(3, 3, mockPrinter)
        board.positions = [3, 6, 1, 0, 8, 7, 2, 4, 5]

        const actual = board.getHTMLPosition(tile)

        expect(actual).toEqual("test")
        expect(mockPrinter.toHTMLPosition).toHaveBeenCalledWith(expectedX, expectedY)
    })

    test.each([
        [["0px", "40px"], [0, 40]],
        [["40px", "0px"], [40, 0]],
        [["40px", "80px"], [40, 80]],
        [["40px", "40px"], [40, 40]],
        [["80px", "80px"], [80, 80]]
    ])("getTileByHTMLPosition", (position, expected) => {
        const board = new Board(3, 3, mockPrinter)
        board.position = [3, 6, 1, 0, 8, 7, 2, 4, 5]

        const actual = board.getTileByHTMLPosition(position)

        expect(actual).toEqual("test")
        expect(mockPrinter.fromHTMLPosition).toHaveBeenCalledWith(expected[0], expected[1])
    })

    test("updateTileWidth", () => {
        const board = new Board(3, 3, mockPrinter)

        board.updateTileWidth()

        expect(mockPrinter.updateTileWidth).toHaveBeenCalled()
    })
})
