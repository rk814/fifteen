import {afterEach, describe, expect, test, jest, beforeEach} from "@jest/globals";

import {PositionPrinter} from "../../src/modules/board/PositionPrinter"

jest.mock("../../src/modules/utils/cssReader", () => ({
    readTileSizeFromCSS: jest.fn()
}))

import {readTileSizeFromCSS} from "../../src/modules/utils/cssReader.js"


describe("PositionPrinter", () => {
    beforeEach(() => {
        readTileSizeFromCSS.mockImplementation(() => 5)
    })

    afterEach(() => {
        jest.clearAllMocks()
    })

    test("constructor", () => {
        const printer = new PositionPrinter()

        expect(readTileSizeFromCSS).toHaveBeenCalled()
        expect(printer.tileWidth).toEqual(5)
    })

    test("updateTileWidth", () => {
        readTileSizeFromCSS.mockReset()
        readTileSizeFromCSS.mockImplementationOnce(() => 5).mockImplementationOnce(() => 10)

        const printer = new PositionPrinter()
        printer.updateTileWidth()

        expect(readTileSizeFromCSS).toHaveBeenCalledTimes(2)
        expect(printer.tileWidth).toEqual(10)
    })

    test.each([
        [0, 0, ["0px", "0px"]],
        [1, 2, ["5px", "10px"]],
        [4, 3, ["20px", "15px"]],
    ])("toHTMLPosition", (x, y, expected) => {
        const printer = new PositionPrinter()

        const actual = printer.toHTMLPosition(x, y)

        expect(actual).toEqual(expected)
    })

    test.each([
        ["0px", "0px", [0, 0]],
        ["5px", "10px", [1, 2]],
        ["20px", "15px", [4, 3]],
    ])("fromHTMLPosition", (x, y, expected) => {
        const printer = new PositionPrinter()

        const actual = printer.fromHTMLPosition(x, y)

        expect(actual).toEqual(expected)
    })
})