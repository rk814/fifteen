import {readTileSizeFromCSS} from "../utils/cssReader"
import {Position} from "../utils/position.js";

export {PositionPrinter}


class PositionPrinter {
    #tileSize

    constructor() {
        this.updateTileSize()
    }


    get tileSize() {
        return this.#tileSize
    }

    updateTileSize() {
        this.#tileSize = readTileSizeFromCSS()
    }

    toHTMLPosition(x, y) {
        const position = new Position(x, y)
        const result = position.multiply(this.#tileSize)
        return result.asHTMLArray()
    }

    fromHTMLPosition(x, y) {
        const position = new Position(x,y)
        const result = position.divide(this.#tileSize)
        return result.asArray()
    }
}