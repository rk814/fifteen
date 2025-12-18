import {popRandom} from "../../src/modules/utils/arrayUtils.js";


describe("pop random elements", () => {
    let randomSpy

    beforeEach(() => {
        randomSpy = jest.spyOn(Math, "random")
            .mockReturnValueOnce(0.1)
            .mockReturnValueOnce(0.9)
            .mockReturnValueOnce(0.5)
    })

    afterEach(() => randomSpy.mockRestore())


    test("should return element when array has only one element", () => {
        const array = [9]
        expect(popRandom(array)).toBe(9)
        expect(Math.random).toHaveBeenCalled()
    })

    test("should return all elements in continue requests", () => {
        const array = [1, 2, 3]
        const initialElements = [...array]

        const actual1 = popRandom(array);
        expect(initialElements).toContain(actual1)
        expect(array).not.toContain(actual1)
        const actual2 = popRandom(array);
        expect(initialElements).toContain(actual2)
        expect(array).not.toContain(actual2)
        const actual3 = popRandom(array);
        expect(initialElements).toContain(actual3)
        expect(array).not.toContain(actual3)

        expect([actual1, actual2, actual3]).not.toEqual(initialElements)
        expect([actual1, actual3, actual2]).toEqual(initialElements)

        expect(Math.random).toHaveBeenCalledTimes(3)
    })

    test("should return undefined when array is empty", () => {
        const array = []
        expect(popRandom(array)).toBeUndefined()
        expect(Math.random).toHaveBeenCalled()
    })
})