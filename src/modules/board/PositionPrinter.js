import { readTileSizeFromCSS } from "../utils/cssReader"

export {PositionPrinter}


class PositionPrinter {
    #tileWidth

    constructor() {
        this.updateTileWidth()
    }


    get tileWidth() {
        return this.#tileWidth
    }

    updateTileWidth() {
        this.#tileWidth = readTileSizeFromCSS()
    }

    toHTMLPosition(x, y) {
        return [`${x * this.#tileWidth}px`, `${y * this.#tileWidth}px`]
    }

    fromHTMLPosition(x, y) {
        return [parseInt(x) / this.#tileWidth, parseInt(y) / this.#tileWidth]
    }
}