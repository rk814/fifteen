/**
 * @jest-environment jsdom
 */

import {readTileSizeFromCSS} from "../../src/modules/utils/cssReader.js"


describe("read tile size from css", () => {
    let createElementSpy
    let getComputedStyleSpy

    beforeEach(() => {
        createElementSpy = jest.spyOn(document, "createElement")
            .mockImplementation((tagName) => ({
                className: '',
                style: {},

            }))

        jest.spyOn(document.body, "appendChild")
            .mockImplementation((el) => {
                jest.fn()
            })

        jest.spyOn(document.body, "removeChild")
            .mockImplementation((el) => {
                jest.fn()
            })

    })

    afterEach(() => {
        jest.restoreAllMocks()
    })

    test("should read value of tile size", () => {
        getComputedStyleSpy = jest.spyOn(window, "getComputedStyle")
            .mockImplementationOnce((object) => ({
                width: 7
            }))

        expect(readTileSizeFromCSS()).toBe(7)
        expect(createElementSpy).toHaveBeenCalledTimes(1)
        expect(getComputedStyleSpy).toHaveBeenCalledTimes(1)
        expect(createElementSpy.mock.results[0].value.className).toBe("game-tile")
        expect(createElementSpy.mock.results[0].value.style).toEqual({position: "absolute", visibility: "hidden"})
    })
})