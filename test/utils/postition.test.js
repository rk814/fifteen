import {Position} from "../../src/modules/utils/position.js"
import {describe, test, expect} from "@jest/globals";

describe("position class", () => {
    test("should return position as array", () => {
        const pos = new Position(0, 1)

        expect(pos.asArray()).toEqual([0, 1])
    })

    describe("fromElementStyle", () => {
        test("should create position from left and top values", () => {
            const element = document.createElement("div")
            element.style.left = "1px"
            element.style.top = "2px"

            const actual = Position.fromElementStyle(element);

            expect(actual).toEqual(new Position(1, 2))
        })

        test("should create position from bottom and right values", () => {
            const element = document.createElement("div")
            element.style.right = "1px"
            element.style.bottom = "2px"

            const actual = Position.fromElementStyle(element);

            expect(actual).toEqual(new Position(1, 2))
        })

        test("should create position 0,0 when non values are present", () => {
            const element = document.createElement("div")

            const actual = Position.fromElementStyle(element);

            expect(actual).toEqual(new Position(0, 0))
        })
    })

    test.each([
        [0, 0, 0],
        [1, 0, 1],
        [0, 1, 1],
        [1, 1, Math.sqrt(2)],
        [10, 7, Math.sqrt(149)]
    ])("should return position vector length", (x, y, expected) => {
        const pos = new Position(x, y)

        const actual = pos.length
        expect(actual).toBeCloseTo(expected)
    })

    test("position 1,2 should be greater then pos 0,1", () => {
        const pos1 = new Position(1, 2)
        const pos2 = new Position(0, 1)

        expect(pos1.compareTo(pos2)).toEqual(1)
    })

    test("position 0,2 should be greater then pos 5,1", () => {
        const pos1 = new Position(0, 2)
        const pos2 = new Position(5, 1)

        expect(pos1.compareTo(pos2)).toEqual(1)
    })

    test("position 0,2 should not be greater then pos 5,2", () => {
        const pos1 = new Position(0, 2)
        const pos2 = new Position(5, 2)

        expect(pos1.compareTo(pos2)).toEqual(-1)
    })

    test("position 0,2 should be equal to pos 0,2", () => {
        const pos1 = new Position(0, 2)
        const pos2 = new Position(0, 2)

        expect(pos1.compareTo(pos2)).toEqual(0)
    })

    test("should throw an error when comparing to object of other class", () => {
        const pos1 = new Position(0, 2)
        const pos2 = [1, 2]

        expect(() => pos1.compareTo(pos2)).toThrow(Error)
    })

    test("should subtract two positions", () => {
        const pos1 = new Position(5, 10)
        const pos2 = new Position(2, 2)

        const actual = pos1.subtract(pos2)

        expect(actual).toEqual(new Position(3, 8))
    })

    test("should return array of string values with px suffix", () => {
        const pos = new Position(1, 2)

        const actual = pos.asHTMLArray()

        expect(actual).toContainEqual("1px")
        expect(actual).toContainEqual("2px")
    })

    test.each([
        [1, 2, 1, 1, 2],
        [1, 2, 2, 2, 4],
        [1, 2, 0, 0, 0],
        [1, 2, 10, 10, 20],
    ])("should return new position multiply by proper value", (x, y, value, expectedX, expectedY) => {
        const pos = new Position(x, y)

        const actual = pos.multiply(value)

        expect(actual.x).toEqual(expectedX)
        expect(actual.y).toEqual(expectedY)
    })

    test.each([
        [1, 2, 1, 1, 2],
        [2, 4, 2, 1, 2],
        [1, 2, 2, 0, 1],
        [10, 20, 10, 1, 2],
    ])("should return new position divided by proper value", (x, y, value, expectedX, expectedY) => {
        const pos = new Position(x, y)

        const actual = pos.divide(value)

        expect(actual.x).toEqual(expectedX)
        expect(actual.y).toEqual(expectedY)
    })
})