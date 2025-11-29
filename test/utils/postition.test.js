import {Position} from "../../js/utils/position.js"

describe("position class", () => {
    test("should return position as array", () => {
        const pos = new Position(0, 1)

        expect(pos.asArray()).toEqual([0, 1])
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

    test("should throw an error when comparing to object of other class", ()=>{
        const pos1 = new Position(0, 2)
        const pos2 = [1,2]

        expect(()=>pos1.compareTo(pos2)).toThrow(Error)
    })
})