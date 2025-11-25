/**
 * @jest-environment jsdom
 */

import {popRandomElement} from "../js/boardSetup.js";

describe("popRandomElement", () => {
    let randomSpy

    beforeEach(() => {
        randomSpy = jest.spyOn(Math, "random")
            .mockReturnValueOnce(0.1)
            .mockReturnValueOnce(0.9)
            .mockReturnValueOnce(0.5)
    })

    afterEach(() => randomSpy.mockRestore())


    test("getElementWhenArrayHasOneElement", () => {
        const array = [9]
        expect(popRandomElement(array)).toBe(9)
        expect(Math.random).toHaveBeenCalled()
    })

    test("getAllElementsWhenExecuteManyTimesInRandomOrder", () => {
        const array = [1, 2, 3]
        const initialElements = [...array]

        const actual1 = popRandomElement(array);
        expect(initialElements).toContain(actual1)
        expect(array).not.toContain(actual1)
        const actual2 = popRandomElement(array);
        expect(initialElements).toContain(actual2)
        expect(array).not.toContain(actual2)
        const actual3 = popRandomElement(array);
        expect(initialElements).toContain(actual3)
        expect(array).not.toContain(actual3)

        expect([actual1, actual2, actual3]).not.toEqual(initialElements)
        expect([actual1, actual3, actual2]).toEqual(initialElements)

        expect(Math.random).toHaveBeenCalledTimes(3)
    })

    test("getUndefinedWhenArrayIsEmpty", () => {
        const array = []
        expect(popRandomElement(array)).toBeUndefined()
        expect(Math.random).toHaveBeenCalled()
    })
})