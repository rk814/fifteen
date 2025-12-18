import {CurrentLevel} from "../../src/modules/utils/currentLevel.js";


describe("current level class", () => {
    const levels = {
        easy: {
            id: "easy",
            boardSize: 4,
        },
        medium: {
            id: "medium",
            boardSize: 5,
        },
    }

    test("should contain level id and board size if set properly", () => {
        const level = new CurrentLevel(levels)
        level.set("easy")

        expect(level.id).toBe("easy")
        expect(level.boardSize).toEqual(4)
    })

    test("should throw error when not valid level was set", ()=>{
        const level = new CurrentLevel(levels)

        expect(()=> level.set("non_existing_name")).toThrow(Error)
    })

    test("should return undefined when level was not set", ()=>{
        const level = new CurrentLevel(levels)

        expect(level.id).toBeUndefined()
        expect(level.boardSize).toBeUndefined()
    })

    test("should contain new values of level id and board size if re-set", ()=>{
        const level = new CurrentLevel(levels)
        level.set("easy")
        level.set("medium")

        expect(level.id).toBe("medium")
        expect(level.boardSize).toBe(5)
    })
});