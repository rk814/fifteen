import {PositionPrinter} from "./PositionPrinter.js"

export {Board}

/**
 * 15-puzzle game board.
 *
 * Generates and manages random positions for the tiles.
 *
 * The array `positions` maps tile numbers to board positions.
 * - The **value** in the array is the tile number.
 * - The **index** at that index is the tile’s position on the board,
 *   counted from left to right, row by row.
 *
 * Index `0` represents the top-left corner.
 * The tile number `0` represents the empty space.
 *
 * Example (3×3 board):
 *   positions = [7, 4, 3, 0, 6, 1, 2, 5, 8]
 *
 *   - Tile 0 (empty space) is at position 3 (center-left corner)
 *   - Tile 6 is at position 5 (center)
 *   - Tile 8 is at position 8 (bottom-right corner)
 */
class Board {
    #board = []
    #width
    #height
    #printer

    constructor(width, height, printer = new PositionPrinter()) {
        this.#width = width
        this.#height = height
        this.#printer = printer
        this.#createNewBoard()
    }


    get board() {
        return this.#board
    }

    set board(value) {
        this.#board = value
    }

    getHTMLPosition(tileNumber) {
        const pos = this.#board.indexOf(tileNumber)
        const x = pos % this.#width
        const y = Math.floor(pos / this.#width)
        return this.#printer.toHTMLPosition(x, y)
    }

    getTileByHTMLPosition(x, y) {
        return this.#printer.fromHTMLPosition(x, y)
    }

    updateTileSize() {
        this.#printer.updateTileSize()
    }

    #createNewBoard() {
        let board
        let inversions
        do {
            board = this.#generateRandomBoard()
            inversions = this.#countInversions(board)
        }
        while (!(this.#isSolvable(board, inversions)) || this.#isAlreadySolved(inversions))
        this.#board = board
    }

    #generateRandomBoard() {
        const length = this.#width * this.#height
        const numbers = Array.from({length: length}, (_, i) => i)

        const result = []
        while (numbers.length > 0) {
            const start = Math.floor(Math.random() * numbers.length);
            result.push(...numbers.splice(start, 1))
        }
        return result
    }

    #isSolvable(board, inversions) {
        const emptyRow = this.#height - Math.floor(board.indexOf(0) / this.#width)

        return (this.#isSolvableWhenWidthEven(inversions, emptyRow) || this.#isSolvableWhenWidthOdd(inversions))
    }

    #isSolvableWhenWidthEven(inversions, emptyRow) {
        return this.#width % 2 === 0 && ((inversions + emptyRow) % 2 !== 0)
    }

    #isSolvableWhenWidthOdd(inversions) {
        return this.#width % 2 !== 0 && inversions % 2 === 0
    }

    #isAlreadySolved(inversions) {
        return inversions === 0
    }

    #countInversions = (board) => {
        let inversions = 0
        for (let i = 0; i < board.length; i++) {
            for (let j = i + 1; j < board.length; j++) {
                const pos1 = board[i]
                const pos2 = board[j]
                if (pos1 !== 0 && pos2 !== 0 && pos1 > pos2) {
                    inversions++
                }
            }
        }
        return inversions
    }
}