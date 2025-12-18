const mockInstance = ({set: jest.fn()})

jest.mock("../src/moduls/utils/currentLevel.js", () => ({
    CurrentLevel: jest.fn(() => mockInstance)
}))
jest.mock("../src/moduls/board/createBoard.js", () => ({
    createBoard: jest.fn()
}))
jest.mock("../src/moduls/events/gameEvents.js", () => ({
    addGameEvents: jest.fn()
}))


describe("startGame", () => {
    test("start game", async () => {
        const {createBoard} = await import( "../src/moduls/board/createBoard.js")
        const {addGameEvents} = await import( "../src/moduls/events/gameEvents.js")
        const {startGame} = await import( "../src/moduls/game/startGame.js")
        const {CurrentLevel} = await import( "../src/moduls/utils/currentLevel.js")

        const config = {
            LEVELS: {},
            DEFAULT_LEVEL: {}
        }
        startGame(config)

        expect(CurrentLevel).toHaveBeenCalledWith(config.LEVELS)
        expect(mockInstance.set).toHaveBeenCalledWith(config.DEFAULT_LEVEL)

        window.dispatchEvent(new Event('load'));
        expect(createBoard).toHaveBeenCalledTimes(1)
        expect(addGameEvents).toHaveBeenCalledTimes(1)
    })
})