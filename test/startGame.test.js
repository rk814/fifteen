const mockInstance = ({set: jest.fn()})

jest.mock("../src/utils/currentLevel.js", () => ({
    CurrentLevel: jest.fn(() => mockInstance)
}))
jest.mock("../src/board/boardSetup.js", () => ({
    createBoard: jest.fn()
}))
jest.mock("../src/events/gameEvents.js", () => ({
    addGameEvents: jest.fn()
}))


describe("startGame", () => {
    test("start game", async () => {
        const {createBoard} = await import( "../src/board/boardSetup.js")
        const {addGameEvents} = await import( "../src/events/gameEvents.js")
        const {startGame} = await import( "../src/game/startGame.js")
        const {CurrentLevel} = await import( "../src/utils/currentLevel.js")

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