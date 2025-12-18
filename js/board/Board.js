/**
 * 15-puzzle game board.
 *
 * Generates and manages random positions for the tiles.
 *
 * The array `positions` maps tile numbers to board positions.
 * - The **index** in the array is the tile number.
 * - The **value** at that index is the tile’s position on the board,
 *   counted from left to right, row by row.
 *
 * Position `0` represents the top-left corner.
 * The tile number `0` represents the empty space.
 *
 * Example (3×3 board):
 *   positions = [7, 4, 3, 0, 6, 1, 2, 5, 8]
 *
 *   - Tile 0 (empty space) is at position 7 (bottom-center)
 *   - Tile 1 is at position 4 (center)
 *   - Tile 8 is at position 8 (bottom-right corner)
 */
class Board {
    #positions = []

    constructor(width, height, tileSize) {
        // ??? seter with update ?
        this.width = width
        this.height = height
        this.tileSize = tileSize
    }

    get position() {
        return this.#positions
    }

    set position(positions) {
        this.#positions = positions
    }

    getHTMLPosition(tileNumber) {
        // todo
    }

    getTileByHTMLPosition(position) {
        // todo
    }

    updateBoardDimensions() {
        // todo - instead of constructor?
    }

    createNewBoard() {
        // while loop until solvable board
    }

    #generateShuffledPositions() {
        // todo
    }

    #isBoardSolvable() {
        // todo
    }

    #getRow(row) {
        // todo
    }

    #getCol(col) {
        // todo
    }

    #getEmptyRow() {
        // todo
    }
}