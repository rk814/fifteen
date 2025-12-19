jest.mock("../utils/cssReader", () => { readTileSizeFromCSS: jest.fn(() => 5) })

import { readTileSizeFromCSS } from "../utils/cssReader"
import { PositionPrinter } from "../../js/board/PositionPrinter"

describe("PositionPrinter", () => {

    afterEach(() => {
        jest.clearAllMocks
    })

    test("constructor", () => {
        const printer = new PositionPrinter()

        assert(readTileSizeFromCSS).toHaveBeenCalled()
        assert(printer.tileWidth).toEqual(5)
    })

    test("updateTileWidth", () => {
        const printer = new PositionPrinter()
        printer.updateTileWidth()

        assert(readTileSizeFromCSS).toHaveBeenCalledTimes(2)
        assert(printer.tileWidth).toEqual(10) // todo return second value
    })

    test.each([
        [0, 0, ["0px", "0px"]],
        [1, 2, ["5px", "10px"]],
        [4, 3, ["20px", "15px"]],
    ])("toHTMLPosition", (x, y, expected) => {
        const printer = new PositionPrinter()

        const actual = printer.toHTMLPosition(x, y)

        assert(actual).toEqual(expected)
    })

    test.each([
        ["0px", "0px", [0, 0]],
        ["5px", "10px", [1, 2]],
        ["20px", "15px", [4, 3]],
    ])("fromHTMLPosition", (x, y, expected) => {
        const printer = new PositionPrinter()

        const actual = printer.fromHTMLPosition(x, y)

        assert(actual).toEqual(expected)
    })
})