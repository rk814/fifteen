import {Board} from "../../src/modules/board/Board.js"
import {test, describe, expect, jest, beforeEach, afterEach} from "@jest/globals"
import {Position} from "../../src/modules/utils/position.js";


describe("Board", () => {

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
        const board = new Board(3, 3)

        expect(board.board.length).toEqual(9)
        expect(board.board).not.toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
        expect(board.board).not.toEqual([1, 2, 3, 4, 5, 6, 7, 8, 0])
        expect(board.board.sort()).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for the simplest case", () => {
        const board = new Board(2, 2)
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

        ]).toContainEqual(board.board)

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
        ).not.toContainEqual(board.board)
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for odd width", () => {
        const board = new Board(5, 5)

        const inversions = getInversions(board.board)

        expect(inversions % 2 === 0).toBe(true)
    })

    test.each(Array.from({length: 50}))("constructor should generate solvable puzzles for even width", () => {
        const board = new Board(4, 4)

        const inversions = getInversions(board.board)

        const emptyRow = 4 - Math.floor(board.board.indexOf(0) / 4)

        expect((inversions + emptyRow) % 2 !== 0).toBe(true)
    })

    test.each([
        [0, 0, 1],
        [2, 0, 2],
        [5, 2, 2],
        [7, 2, 1],
        [8, 1, 1],
    ])("getPosition", (tile, expectedX, expectedY) => {
        const board = new Board(3, 3)
        board.board = [3, 6, 1, 0, 8, 7, 2, 4, 5]

        const actual = board.getPosition(tile)

        expect(actual).toBeInstanceOf(Position)
        expect(actual.x).toEqual(expectedX)
        expect(actual.y).toEqual(expectedY)
    })
})
